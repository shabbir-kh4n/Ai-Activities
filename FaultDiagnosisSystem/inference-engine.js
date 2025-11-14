/**
 * Inference Engine - Logic-based reasoning system
 * Implements forward chaining (data-driven) and backward chaining (goal-driven)
 */

class InferenceEngine {
    constructor() {
        this.rules = [];
        this.facts = new Set();
        this.inferenceTrace = [];
    }

    /**
     * Add a rule to the knowledge base
     * @param {Object} rule - {conditions: [...], conclusion: '...', description: '...'}
     */
    addRule(rule) {
        this.rules.push(rule);
    }

    /**
     * Add multiple rules
     */
    addRules(rules) {
        rules.forEach(rule => this.addRule(rule));
    }

    /**
     * Add a fact to the knowledge base
     */
    addFact(fact) {
        this.facts.add(fact);
    }

    /**
     * Clear all facts
     */
    clearFacts() {
        this.facts.clear();
        this.inferenceTrace = [];
    }

    /**
     * Forward Chaining - Data-driven inference
     * Start from known facts and apply rules to derive new conclusions
     */
    forwardChaining() {
        this.inferenceTrace = [];
        this.inferenceTrace.push({
            step: 0,
            type: 'initial',
            message: `Starting with facts: ${Array.from(this.facts).join(', ')}`,
            facts: new Set(this.facts)
        });

        let newFactsAdded = true;
        let iteration = 0;
        const derivedFacts = new Set(this.facts);

        while (newFactsAdded && iteration < 100) { // Prevent infinite loops
            newFactsAdded = false;
            iteration++;

            for (const rule of this.rules) {
                // Check if all conditions of the rule are satisfied
                const conditionsMet = rule.conditions.every(condition => 
                    derivedFacts.has(condition)
                );

                // If conditions are met and conclusion is not already known
                if (conditionsMet && !derivedFacts.has(rule.conclusion)) {
                    derivedFacts.add(rule.conclusion);
                    newFactsAdded = true;

                    this.inferenceTrace.push({
                        step: this.inferenceTrace.length,
                        type: 'forward',
                        rule: rule,
                        message: `Applied rule: ${rule.description}`,
                        conditions: [...rule.conditions],
                        conclusion: rule.conclusion,
                        allFacts: new Set(derivedFacts)
                    });
                }
            }
        }

        return {
            conclusions: Array.from(derivedFacts).filter(fact => !this.facts.has(fact)),
            allFacts: Array.from(derivedFacts),
            trace: this.inferenceTrace
        };
    }

    /**
     * Backward Chaining - Goal-driven inference
     * Start from a goal and work backward to see if it can be proven
     * @param {string} goal - The conclusion to prove
     */
    backwardChaining(goal, depth = 0, visited = new Set()) {
        const indent = '  '.repeat(depth);
        
        // Avoid infinite recursion
        if (visited.has(goal)) {
            return { proven: false, reason: 'circular dependency' };
        }
        visited.add(goal);

        // Base case: goal is already a known fact
        if (this.facts.has(goal)) {
            this.inferenceTrace.push({
                step: this.inferenceTrace.length,
                type: 'backward',
                depth: depth,
                message: `${indent}✓ ${goal} is a known fact`,
                goal: goal,
                proven: true
            });
            return { proven: true, path: [goal] };
        }

        // Find rules that can prove this goal
        const applicableRules = this.rules.filter(rule => rule.conclusion === goal);

        if (applicableRules.length === 0) {
            this.inferenceTrace.push({
                step: this.inferenceTrace.length,
                type: 'backward',
                depth: depth,
                message: `${indent}✗ No rules to prove ${goal}`,
                goal: goal,
                proven: false
            });
            return { proven: false, reason: 'no applicable rules' };
        }

        // Try to prove the goal using each applicable rule
        for (const rule of applicableRules) {
            this.inferenceTrace.push({
                step: this.inferenceTrace.length,
                type: 'backward',
                depth: depth,
                message: `${indent}Trying rule: ${rule.description}`,
                rule: rule,
                goal: goal
            });

            // Try to prove all conditions
            let allConditionsProven = true;
            const provenPath = [];

            for (const condition of rule.conditions) {
                const result = this.backwardChaining(condition, depth + 1, new Set(visited));
                
                if (!result.proven) {
                    allConditionsProven = false;
                    break;
                }
                
                if (result.path) {
                    provenPath.push(...result.path);
                }
            }

            if (allConditionsProven) {
                this.inferenceTrace.push({
                    step: this.inferenceTrace.length,
                    type: 'backward',
                    depth: depth,
                    message: `${indent}✓ Proven ${goal} using rule: ${rule.description}`,
                    rule: rule,
                    goal: goal,
                    proven: true
                });
                return { proven: true, path: [...provenPath, goal], rule: rule };
            }
        }

        this.inferenceTrace.push({
            step: this.inferenceTrace.length,
            type: 'backward',
            depth: depth,
            message: `${indent}✗ Could not prove ${goal}`,
            goal: goal,
            proven: false
        });

        return { proven: false, reason: 'conditions not met' };
    }

    /**
     * Find all possible faults using backward chaining
     * @param {Array} possibleFaults - List of potential fault conclusions
     */
    findAllFaults(possibleFaults) {
        const provenFaults = [];
        
        this.inferenceTrace = [];
        this.inferenceTrace.push({
            step: 0,
            type: 'initial',
            message: `Starting backward chaining with facts: ${Array.from(this.facts).join(', ')}`,
            facts: new Set(this.facts)
        });

        for (const fault of possibleFaults) {
            const visited = new Set();
            const result = this.backwardChaining(fault, 0, visited);
            
            if (result.proven) {
                provenFaults.push({
                    fault: fault,
                    path: result.path,
                    rule: result.rule
                });
            }
        }

        return {
            faults: provenFaults,
            trace: this.inferenceTrace
        };
    }

    /**
     * Get all rules as formatted text
     */
    getRulesText() {
        return this.rules.map((rule, index) => ({
            index: index + 1,
            description: rule.description,
            if: rule.conditions.join(' AND '),
            then: rule.conclusion
        }));
    }

    /**
     * Get current facts
     */
    getFacts() {
        return Array.from(this.facts);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InferenceEngine;
}
