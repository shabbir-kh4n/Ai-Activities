from flask import Flask, jsonify, render_template, request
from logic_engine import Fact, Rule, KnowledgeBase, pretty_proof


app = Flask(__name__)


def parse_fact_string(s: str) -> Fact:
    s = s.strip()
    if "(" not in s:
        return Fact(s)
    pred, rest = s.split("(", 1)
    rest = rest[:-1] if rest.endswith(")") else rest
    parts = [p.strip() for p in rest.split(",")]
    args = []
    for p in parts:
        try:
            v = float(p)
            args.append(v)
        except ValueError:
            args.append(p)
    return Fact(pred, tuple(args))


def build_kb_with_rules() -> KnowledgeBase:
    kb = KnowledgeBase()
    # MotionDetected ∧ NightTime → TurnOn(Lights)
    kb.add_rule(Rule(premises=(Fact("MotionDetected"), Fact("NightTime")), conclusion=Fact("TurnOn", ("Lights",))))
    # Temperature(Room, T) ∧ T < 18 → TurnOn(Heater, Room)
    kb.add_rule(Rule(premises=(Fact("Temperature", ("?Room", "?T")), ("<", "?T", 18)), conclusion=Fact("TurnOn", ("Heater", "?Room"))))
    # Temperature(Room, T) ∧ T > 26 → TurnOn(AC, Room)
    kb.add_rule(Rule(premises=(Fact("Temperature", ("?Room", "?T")), (">", "?T", 26)), conclusion=Fact("TurnOn", ("AC", "?Room"))))
    # TurnOn(Heater, Room) → IncreaseEnergyUsage
    kb.add_rule(Rule(premises=(Fact("TurnOn", ("Heater", "?Room")),), conclusion=Fact("IncreaseEnergyUsage")))
    # EnergyUsageHigh → Alert(User)
    kb.add_rule(Rule(premises=(Fact("EnergyUsageHigh"),), conclusion=Fact("Alert", ("User",))))
    return kb


def run_actual_forward_chaining(initial_facts):
    kb = build_kb_with_rules()
    for s in initial_facts:
        kb.tell(parse_fact_string(s))
    new_facts, trace = kb.forward_chain_with_trace()
    all_facts = [str(f) for f in kb.facts]
    derived_facts = [str(f) for f in new_facts]
    actions = [str(f) for f in kb.facts if f.predicate == "TurnOn"]
    return {"initial_facts": initial_facts, "derived_facts": derived_facts, "all_facts": all_facts, "actions": actions, "trace": trace}



@app.get("/")
def index():
    return render_template("index.html")


@app.post("/run-inference")
def run_inference():
    data = request.get_json(silent=True) or {}
    initial_facts = data.get("initial_facts") or []
    if not isinstance(initial_facts, list):
        return jsonify({"error": "initial_facts must be a list of strings"}), 400
    result = run_actual_forward_chaining(initial_facts)
    return jsonify(result)


@app.post("/get-proof")
def get_proof():
    data = request.get_json(silent=True) or {}
    initial_facts = data.get("initial_facts") or []
    goal = data.get("goal") or ""
    if not isinstance(goal, str):
        return jsonify({"error": "goal must be a string"}), 400
    kb = build_kb_with_rules()
    for s in initial_facts:
        kb.tell(parse_fact_string(s))
    goal_fact = parse_fact_string(goal)
    proof = kb.backward_chain(goal_fact)
    proof_str = pretty_proof(proof) if proof else "No proof available."
    return jsonify({"goal": goal, "proof": proof_str})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)

