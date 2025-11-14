from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, Iterable, List, Optional, Sequence, Tuple, Union


Term = Union[str, float, int]


@dataclass(frozen=True)
class Fact:
    predicate: str
    args: Tuple[Term, ...] = ()

    def is_ground(self) -> bool:
        return all(not is_variable(a) for a in self.args)

    def substitute(self, subst: Dict[str, Term]) -> "Fact":
        return Fact(self.predicate, tuple(apply_subst(a, subst) for a in self.args))

    def __str__(self) -> str:
        if not self.args:
            return self.predicate
        printable = ", ".join(map(format_term, self.args))
        return f"{self.predicate}({printable})"


Premise = Union[Fact, Tuple[str, Term, Term]]  # e.g., ("<", "?T", 18)


@dataclass(frozen=True)
class Rule:
    premises: Tuple[Premise, ...]
    conclusion: Fact

    def __str__(self) -> str:
        left = []
        for p in self.premises:
            if isinstance(p, Fact):
                left.append(str(p))
            else:
                op, l, r = p
                left.append(f"{format_term(l)} {op} {format_term(r)}")
        return f"{' ∧ '.join(left)} → {self.conclusion}"


def is_variable(term: Term) -> bool:
    return isinstance(term, str) and term.startswith("?")


def apply_subst(term: Term, subst: Dict[str, Term]) -> Term:
    if is_variable(term):
        # Chase substitutions until ground or fixed point
        seen = set()
        v = term
        while is_variable(v) and v in subst and v not in seen:
            seen.add(v)
            v = subst[v]  # type: ignore[index]
        return v
    return term


def unify(a: Term, b: Term, subst: Optional[Dict[str, Term]] = None) -> Optional[Dict[str, Term]]:
    subst = {} if subst is None else dict(subst)
    a = apply_subst(a, subst)
    b = apply_subst(b, subst)

    if a == b:
        return subst

    if is_variable(a):
        if occurs_check(a, b, subst):
            return None
        subst[a] = b  # type: ignore[index]
        return subst

    if is_variable(b):
        if occurs_check(b, a, subst):
            return None
        subst[b] = a  # type: ignore[index]
        return subst

    return None


def occurs_check(var: Term, value: Term, subst: Dict[str, Term]) -> bool:
    if not is_variable(var):
        return False
    value = apply_subst(value, subst)
    return var == value


def unify_facts(a: Fact, b: Fact, subst: Optional[Dict[str, Term]] = None) -> Optional[Dict[str, Term]]:
    if a.predicate != b.predicate or len(a.args) != len(b.args):
        return None
    s: Optional[Dict[str, Term]] = {} if subst is None else dict(subst)
    for x, y in zip(a.args, b.args):
        s = unify(x, y, s)
        if s is None:
            return None
    return s


def format_term(t: Term) -> str:
    if isinstance(t, (int, float)):
        return str(t)
    return t


class KnowledgeBase:
    def __init__(self) -> None:
        self.facts: List[Fact] = []
        self.rules: List[Rule] = []

    # Facts and rules management
    def tell(self, fact: Fact) -> None:
        if fact not in self.facts:
            self.facts.append(fact)

    def add_rule(self, rule: Rule) -> None:
        self.rules.append(rule)

    # Forward chaining: derive all consequences until fixpoint
    def forward_chain(self) -> List[Fact]:
        derived_any = True
        newly_added: List[Fact] = []
        while derived_any:
            derived_any = False
            for rule in self.rules:
                for subst in self._solutions_for_premises(rule.premises):
                    concl = rule.conclusion.substitute(subst)
                    if concl not in self.facts:
                        self.facts.append(concl)
                        newly_added.append(concl)
                        derived_any = True
        return newly_added

    # Forward chaining with a human-readable trace of applied rules
    def forward_chain_with_trace(self) -> Tuple[List[Fact], List[str]]:
        newly_added: List[Fact] = []
        trace: List[str] = []
        derived_any = True
        while derived_any:
            derived_any = False
            for rule in self.rules:
                for subst in self._solutions_for_premises(rule.premises):
                    concl = rule.conclusion.substitute(subst)
                    if concl not in self.facts:
                        self.facts.append(concl)
                        newly_added.append(concl)
                        trace.append(f"Applied: {rule}  ⇒  {concl}")
                        derived_any = True
        return newly_added, trace

    def _solutions_for_premises(self, premises: Sequence[Premise]) -> Iterable[Dict[str, Term]]:
        def backtrack(i: int, current_subst: Dict[str, Term]) -> Iterable[Dict[str, Term]]:
            if i == len(premises):
                yield current_subst
                return
            p = premises[i]
            if isinstance(p, Fact):
                # Try unify with any known fact
                for fact in self.facts:
                    if fact.predicate != p.predicate or len(fact.args) != len(p.args):
                        continue
                    s = unify_facts(p, fact, current_subst)
                    if s is not None:
                        yield from backtrack(i + 1, s)
            else:
                op, l, r = p
                l_eval = apply_subst(l, current_subst)
                r_eval = apply_subst(r, current_subst)
                if isinstance(l_eval, str) and is_variable(l_eval):
                    # Cannot evaluate constraint without binding
                    return
                if isinstance(r_eval, str) and is_variable(r_eval):
                    return
                if _eval_constraint(op, l_eval, r_eval):
                    yield from backtrack(i + 1, current_subst)
        return backtrack(0, {})

    # Backward chaining: attempt to prove goal and return proof tree
    def backward_chain(self, goal: Fact, depth_limit: int = 10) -> Optional["ProofNode"]:
        visited: set[str] = set()

        def prove(target: Fact, depth: int, subst: Dict[str, Term]) -> Optional[ProofNode]:
            if depth > depth_limit:
                return None

            # Check if already a known fact
            for f in self.facts:
                s = unify_facts(target, f, subst)
                if s is not None:
                    return ProofNode(conclusion=target.substitute(s), premises=[], rule=None)

            # Try rules whose conclusion can derive the target
            for rule in self.rules:
                s_head = unify_facts(rule.conclusion, target, subst)
                if s_head is None:
                    continue
                premise_nodes: List[ProofNode] = []
                s_curr: Dict[str, Term] = dict(s_head)
                ok = True
                for prem in rule.premises:
                    if isinstance(prem, Fact):
                        prem_inst = prem.substitute(s_curr)
                        node = prove(prem_inst, depth + 1, s_curr)
                        if node is None:
                            ok = False
                            break
                        # Merge bindings by unifying instantiated premise with the proved conclusion
                        s_merge = unify_facts(prem_inst, node.conclusion, s_curr)
                        if s_merge is None:
                            ok = False
                            break
                        s_curr = s_merge
                        premise_nodes.append(node)
                    else:
                        op, l, r = prem
                        l_eval = apply_subst(l, s_curr)
                        r_eval = apply_subst(r, s_curr)
                        if isinstance(l_eval, str) and is_variable(l_eval):
                            ok = False
                            break
                        if isinstance(r_eval, str) and is_variable(r_eval):
                            ok = False
                            break
                        if not _eval_constraint(op, l_eval, r_eval):
                            ok = False
                            break
                        premise_nodes.append(ProofNode(conclusion=Fact(_constraint_str(op, l_eval, r_eval)), premises=[], rule=None))
                if ok:
                    return ProofNode(conclusion=target.substitute(s_curr), premises=premise_nodes, rule=rule)
            return None

        return prove(goal, 0, {})


def _constraint_str(op: str, l: Term, r: Term) -> str:
    return f"{format_term(l)} {op} {format_term(r)}"


def _eval_constraint(op: str, l: Term, r: Term) -> bool:
    if op == "<":
        return float(l) < float(r)
    if op == "<=":
        return float(l) <= float(r)
    if op == ">":
        return float(l) > float(r)
    if op == ">=":
        return float(l) >= float(r)
    if op == "==":
        return l == r
    if op == "!=":
        return l != r
    raise ValueError(f"Unsupported constraint operator: {op}")


def pretty_proof(node: "ProofNode", indent: int = 0) -> str:
    lines: List[str] = []
    pad = "  " * indent
    head = str(node.conclusion)
    if node.rule is not None:
        head += f"  [by {node.rule}]"
    lines.append(pad + head)
    for child in node.premises:
        lines.append(pretty_proof(child, indent + 1))
    return "\n".join(lines)


@dataclass
class ProofNode:
    conclusion: Fact
    premises: List["ProofNode"]
    rule: Optional[Rule]

