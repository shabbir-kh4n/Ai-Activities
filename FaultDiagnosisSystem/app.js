/**
 * Main Application Logic
 * Handles UI interactions and orchestrates the inference engine
 */

let engine;
let selectedSymptoms = new Set();

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeEngine();
    renderSymptoms();
    renderRules();
    renderFacts();
    attachEventListeners();
});

/**
 * Initialize the inference engine with rules
 */
function initializeEngine() {
    engine = new InferenceEngine();
    engine.addRules(FAULT_RULES);
}

/**
 * Render available symptoms as checkboxes
 */
function renderSymptoms() {
    const container = document.getElementById('symptoms-container');
    
    // Group symptoms by category
    const categories = {};
    AVAILABLE_SYMPTOMS.forEach(symptom => {
        if (!categories[symptom.category]) {
            categories[symptom.category] = [];
        }
        categories[symptom.category].push(symptom);
    });

    // Render each category
    Object.keys(categories).forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'symptom-category';
        
        const categoryTitle = document.createElement('h3');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category;
        categoryDiv.appendChild(categoryTitle);

        categories[category].forEach(symptom => {
            const label = document.createElement('label');
            label.className = 'checkbox-label';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = symptom.id;
            checkbox.value = symptom.id;
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    selectedSymptoms.add(symptom.id);
                } else {
                    selectedSymptoms.delete(symptom.id);
                }
            });
            
            const span = document.createElement('span');
            span.textContent = symptom.label;
            
            label.appendChild(checkbox);
            label.appendChild(span);
            categoryDiv.appendChild(label);
        });

        container.appendChild(categoryDiv);
    });
}

/**
 * Render knowledge base rules
 */
function renderRules() {
    const container = document.getElementById('rules-display');
    const rules = engine.getRulesText();
    
    let html = '<div class="rules-list">';
    rules.forEach(rule => {
        html += `
            <div class="rule-item">
                <div class="rule-number">Rule ${rule.index}</div>
                <div class="rule-description">${rule.description}</div>
                <div class="rule-logic">
                    <span class="rule-if">IF: ${rule.if}</span>
                    <span class="rule-then">THEN: ${rule.then}</span>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

/**
 * Render available facts
 */
function renderFacts() {
    const container = document.getElementById('facts-display');
    
    let html = '<div class="facts-list">';
    html += '<h3>Observable Symptoms (Facts)</h3>';
    html += '<ul>';
    AVAILABLE_SYMPTOMS.forEach(symptom => {
        html += `<li><code>${symptom.id}</code> - ${symptom.label}</li>`;
    });
    html += '</ul>';
    html += '<h3>Possible Fault Conclusions</h3>';
    html += '<ul>';
    POSSIBLE_FAULTS.forEach(fault => {
        const desc = FAULT_DESCRIPTIONS[fault];
        html += `<li><code>${fault}</code> - ${desc ? desc.description : 'Unknown fault'}</li>`;
    });
    html += '</ul>';
    html += '</div>';
    
    container.innerHTML = html;
}

/**
 * Render inference trace
 */
function renderInferenceTrace(trace, method) {
    const container = document.getElementById('inference-trace');
    
    let html = `<div class="trace-container">`;
    html += `<h3>Inference Trace - ${method}</h3>`;
    
    if (!trace || trace.length === 0) {
        html += '<p>No inference steps recorded.</p>';
    } else {
        html += '<div class="trace-steps">';
        trace.forEach(step => {
            const stepClass = step.proven === true ? 'trace-step-success' : 
                            step.proven === false ? 'trace-step-fail' : 'trace-step-info';
            
            html += `<div class="trace-step ${stepClass}">`;
            html += `<div class="trace-step-number">Step ${step.step}</div>`;
            html += `<div class="trace-step-message">${step.message}</div>`;
            
            if (step.rule) {
                html += `<div class="trace-step-rule">Rule: ${step.rule.description}</div>`;
            }
            
            html += '</div>';
        });
        html += '</div>';
    }
    
    html += '</div>';
    container.innerHTML = html;
}

/**
 * Perform diagnosis based on selected method
 */
function performDiagnosis() {
    // Clear previous facts and add selected symptoms
    engine.clearFacts();
    selectedSymptoms.forEach(symptom => engine.addFact(symptom));

    if (selectedSymptoms.size === 0) {
        alert('Please select at least one symptom to diagnose.');
        return;
    }

    const method = document.querySelector('input[name="inference-method"]:checked').value;
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results-container');

    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = '<div class="loading">Analyzing symptoms...</div>';

    // Simulate processing delay for better UX
    setTimeout(() => {
        let html = '';

        if (method === 'forward') {
            const result = engine.forwardChaining();
            html = renderForwardChainingResults(result);
            renderInferenceTrace(result.trace, 'Forward Chaining');
        } else if (method === 'backward') {
            const result = engine.findAllFaults(POSSIBLE_FAULTS);
            html = renderBackwardChainingResults(result);
            renderInferenceTrace(result.trace, 'Backward Chaining');
        } else { // both
            const forwardResult = engine.forwardChaining();
            engine.clearFacts();
            selectedSymptoms.forEach(symptom => engine.addFact(symptom));
            const backwardResult = engine.findAllFaults(POSSIBLE_FAULTS);
            html = renderBothResults(forwardResult, backwardResult);
            renderInferenceTrace([...forwardResult.trace, ...backwardResult.trace], 'Both Methods');
        }

        resultsContainer.innerHTML = html;
        
        // Switch to inference trace tab
        switchTab('inference');
    }, 500);
}

/**
 * Render forward chaining results
 */
function renderForwardChainingResults(result) {
    let html = '<div class="results-method">';
    html += '<h3>🔄 Forward Chaining (Data-Driven Inference)</h3>';
    html += '<p class="method-description">Started with observed symptoms and derived conclusions using logical rules.</p>';
    
    html += '<div class="results-section">';
    html += '<h4>Initial Facts (Observed Symptoms):</h4>';
    html += '<div class="fact-tags">';
    selectedSymptoms.forEach(symptom => {
        const symptomObj = AVAILABLE_SYMPTOMS.find(s => s.id === symptom);
        html += `<span class="tag tag-symptom">${symptomObj ? symptomObj.label : symptom}</span>`;
    });
    html += '</div>';
    html += '</div>';

    if (result.conclusions.length > 0) {
        html += '<div class="results-section">';
        html += '<h4>Diagnosed Faults:</h4>';
        
        result.conclusions.forEach(fault => {
            const desc = FAULT_DESCRIPTIONS[fault];
            if (desc) {
                html += `
                    <div class="fault-card severity-${desc.severity}">
                        <div class="fault-header">
                            <span class="fault-name">${fault.replace(/_/g, ' ').toUpperCase()}</span>
                            <span class="severity-badge">${desc.severity}</span>
                        </div>
                        <div class="fault-description">${desc.description}</div>
                        <div class="fault-actions">
                            <strong>Recommended Actions:</strong>
                            <ul>
                                ${desc.actions.map(action => `<li>${action}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            }
        });
        html += '</div>';
    } else {
        html += '<div class="results-section">';
        html += `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>No Faults Detected</h3>
                <p>The selected symptoms don't match any known fault patterns in our knowledge base.</p>
                <ul>
                    <li>Try selecting more symptoms</li>
                    <li>Check different symptom combinations</li>
                    <li>Switch to Backward Chaining to test specific faults</li>
                </ul>
            </div>
        `;
        html += '</div>';
    }
    
    html += '</div>';
    return html;
}

/**
 * Render backward chaining results
 */
function renderBackwardChainingResults(result) {
    let html = '<div class="results-method">';
    html += '<h3>⏪ Backward Chaining (Goal-Driven Inference)</h3>';
    html += '<p class="method-description">Attempted to prove each possible fault by working backward from conclusions to facts.</p>';
    
    html += '<div class="results-section">';
    html += '<h4>Initial Facts (Observed Symptoms):</h4>';
    html += '<div class="fact-tags">';
    selectedSymptoms.forEach(symptom => {
        const symptomObj = AVAILABLE_SYMPTOMS.find(s => s.id === symptom);
        html += `<span class="tag tag-symptom">${symptomObj ? symptomObj.label : symptom}</span>`;
    });
    html += '</div>';
    html += '</div>';

    if (result.faults.length > 0) {
        html += '<div class="results-section">';
        html += '<h4>Proven Faults:</h4>';
        
        result.faults.forEach(item => {
            const desc = FAULT_DESCRIPTIONS[item.fault];
            if (desc) {
                html += `
                    <div class="fault-card severity-${desc.severity}">
                        <div class="fault-header">
                            <span class="fault-name">${item.fault.replace(/_/g, ' ').toUpperCase()}</span>
                            <span class="severity-badge">${desc.severity}</span>
                        </div>
                        <div class="fault-description">${desc.description}</div>
                        <div class="proof-path">
                            <strong>Proof Path:</strong>
                            <div class="path-chain">
                                ${item.path.map(p => `<span class="path-item">${p}</span>`).join('<span class="path-arrow">→</span>')}
                            </div>
                        </div>
                        <div class="fault-actions">
                            <strong>Recommended Actions:</strong>
                            <ul>
                                ${desc.actions.map(action => `<li>${action}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            }
        });
        html += '</div>';
    } else {
        html += '<div class="results-section">';
        html += `
            <div class="empty-state">
                <div class="empty-state-icon">✓</div>
                <h3>No Faults Proven</h3>
                <p>None of the suspected faults could be proven with the current symptoms.</p>
                <ul>
                    <li>Review your selected symptoms</li>
                    <li>Add more relevant symptoms</li>
                    <li>Try Forward Chaining for data-driven analysis</li>
                </ul>
            </div>
        `;
        html += '</div>';
    }
    
    html += '</div>';
    return html;
}

/**
 * Render both methods side by side
 */
function renderBothResults(forwardResult, backwardResult) {
    let html = '<div class="results-comparison">';
    html += '<div class="comparison-column">';
    html += renderForwardChainingResults(forwardResult);
    html += '</div>';
    html += '<div class="comparison-column">';
    html += renderBackwardChainingResults(backwardResult);
    html += '</div>';
    html += '</div>';
    return html;
}

/**
 * Attach event listeners
 */
function attachEventListeners() {
    // Diagnose button
    document.getElementById('diagnose-btn').addEventListener('click', performDiagnosis);

    // Clear symptoms button
    document.getElementById('clear-symptoms').addEventListener('click', () => {
        selectedSymptoms.clear();
        document.querySelectorAll('#symptoms-container input[type="checkbox"]').forEach(cb => {
            cb.checked = false;
        });
        document.getElementById('results-section').style.display = 'none';
    });

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchTab(tabName);
        });
    });
}

/**
 * Switch between tabs
 */
function switchTab(tabName) {
    // Update button states
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
}
