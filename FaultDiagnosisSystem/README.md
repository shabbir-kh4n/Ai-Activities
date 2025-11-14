# Symbolic Fault Diagnosis System

A logic-based inference system for fault detection and diagnosis using forward and backward chaining algorithms.

## 📋 Overview

This project implements an expert system for diagnosing vehicle faults using symbolic AI techniques. It uses rule-based reasoning to infer faults from observed symptoms, demonstrating both forward chaining (data-driven) and backward chaining (goal-driven) inference methods.

## ✨ Features

- **Symptom-Based Diagnosis**: Select observed symptoms from multiple categories
- **Dual Inference Methods**:
  - **Forward Chaining**: Data-driven reasoning from symptoms to conclusions
  - **Backward Chaining**: Goal-driven reasoning to verify specific faults
- **Visual Inference Tracing**: Step-by-step visualization of reasoning process
- **Comprehensive Rule Base**: 30+ diagnostic rules covering common vehicle faults
- **Interactive Knowledge Base Display**: View all rules and facts in the system
- **Comparison Mode**: Compare both inference methods side-by-side
- **Real-time Diagnostics**: Instant fault detection based on selected symptoms

## 🎯 AI/Logic Concepts Demonstrated

1. **Expert Systems**: Rule-based reasoning for domain-specific problems
2. **Forward Chaining**: Data-driven inference (bottom-up reasoning)
3. **Backward Chaining**: Goal-driven inference (top-down reasoning)
4. **Knowledge Representation**: Facts and rules in symbolic form
5. **Inference Engine**: Automated logical deduction
6. **Conflict Resolution**: Managing multiple applicable rules

## 🚀 How to Use

1. **Open the Application**: Open `index.html` in a web browser
2. **Select Symptoms**: Check observed symptoms from different categories:
   - Engine symptoms (won't start, overheating, noises)
   - Electrical problems (lights, battery)
   - Cooling system issues (temperature, coolant)
   - Performance indicators (acceleration, fuel consumption)
   - Lubrication issues (oil pressure, leaks)
3. **Choose Inference Method**:
   - Forward Chaining: Automatically derive all possible faults
   - Backward Chaining: Verify specific fault hypotheses
   - Both Methods: Compare reasoning approaches
4. **Click "Diagnose Faults"**: View detected faults and reasoning trace
5. **Analyze Results**: Review the inference steps and diagnosed problems

## 💻 Technical Implementation

### Architecture

```
User Interface (index.html)
       ↓
Application Logic (app.js)
       ↓
Inference Engine (inference-engine.js)
       ↓
Knowledge Base (fault-models.js)
```

### Key Components

#### 1. Inference Engine (`inference-engine.js`)

**Forward Chaining Algorithm**:
```
While new facts can be derived:
  For each rule:
    If all conditions are met AND conclusion is not known:
      Add conclusion to facts
      Record inference step
```

**Backward Chaining Algorithm**:
```
To prove goal:
  If goal is a known fact → success
  Else find rules with goal as conclusion:
    Try to prove all conditions recursively
  If any path succeeds → goal proven
```

#### 2. Knowledge Base (`fault-models.js`)
- **18 Observable Symptoms** organized by category
- **30+ Diagnostic Rules** in IF-THEN format
- **Categories**: Engine, Electrical, Cooling, Fuel, Lubrication, Brakes

#### 3. Application Logic (`app.js`)
- UI rendering and event handling
- Symptom selection management
- Result display and formatting
- Inference trace visualization

## 📊 Example Diagnoses

### Example 1: Dead Battery
```
Symptoms: 
  - Engine won't start
  - Starter clicks
  
Inference:
  Rule: IF engine won't start AND starter clicks 
        THEN dead battery
  
Conclusion: Battery is dead → Replace or charge battery
```

### Example 2: Cooling System Fault
```
Symptoms:
  - Engine overheating
  - Temperature gauge high
  - Coolant level low
  
Inference Chain:
  1. Engine overheating + Temperature high 
     → Cooling system fault
  2. Cooling system fault + Coolant low 
     → Coolant leak
  3. Engine overheating + Coolant low 
     → Radiator problem
  
Conclusion: Check for coolant leaks, inspect radiator
```

### Example 3: Charging System Issues
```
Symptoms:
  - Battery light on
  - Dim headlights
  
Inference Chain:
  1. Battery light on + Dim headlights 
     → Weak battery
  2. Battery light on + Weak battery 
     → Faulty alternator
  3. Dim headlights + Battery light on 
     → Charging system fault
  
Conclusion: Test alternator, check battery connections
```

## 🧠 Inference Engine Details

### Forward Chaining
- **Type**: Data-driven reasoning
- **Start Point**: Known facts (symptoms)
- **Process**: Apply rules to derive new facts iteratively
- **Termination**: No new facts can be derived
- **Advantage**: Discovers all possible conclusions from given data

### Backward Chaining
- **Type**: Goal-driven reasoning
- **Start Point**: Hypothesis (specific fault to prove)
- **Process**: Try to prove goal by recursively proving sub-goals
- **Termination**: Goal proven or no proof path exists
- **Advantage**: Focused search, efficient for specific queries

## 📋 Rule Format

```javascript
{
  conditions: ['symptom1', 'symptom2'],
  conclusion: 'fault_name',
  description: 'IF symptom1 AND symptom2 THEN fault_name'
}
```

## 🛠️ Technologies Used

- **HTML5**: Interface structure
- **CSS3**: Modern, card-based styling with gradients
- **Vanilla JavaScript**: Core logic and algorithms
- **ES6 Classes**: Object-oriented inference engine design

## 📁 File Structure

```
FaultDiagnosisSystem/
├── index.html           # Main interface
├── app.js               # Application logic & UI
├── inference-engine.js  # Forward/Backward chaining
├── fault-models.js      # Knowledge base (rules & symptoms)
├── styles.css           # Styling
└── README.md            # This file
```

## 🎨 UI Features

- **Categorized Symptom Selection**: Organized checkbox interface
- **Real-time Inference Trace**: Step-by-step reasoning visualization
- **Color-coded Results**: 
  - Green: Proven facts and successful paths
  - Blue: Intermediate inference steps
  - Red: Failed proof attempts
- **Knowledge Base Viewer**: Browse all rules and facts
- **Comparison Mode**: Side-by-side inference method comparison
- **Responsive Design**: Clean, modern interface

## 📊 Diagnostic Categories

1. **Battery & Electrical**: Starting issues, charging problems, lighting
2. **Cooling System**: Overheating, leaks, thermostat problems
3. **Fuel System**: Poor performance, consumption, starting difficulties
4. **Lubrication**: Oil pressure, leaks, engine wear
5. **Engine Mechanical**: Timing, valves, compression issues
6. **Brake System**: Warning lights, brake performance

## 🔍 How It Works

### Forward Chaining Process
1. User selects symptoms → Added to fact base
2. Engine scans all rules repeatedly
3. When rule conditions are satisfied → Conclusion added as new fact
4. Process continues until no new facts can be derived
5. All derived faults displayed with complete proof trace

### Backward Chaining Process
1. System proposes possible faults as goals to prove
2. For each goal, engine finds rules that conclude that goal
3. Recursively attempts to prove all rule conditions
4. If all conditions can be proven → Goal is proven
5. Displays proven faults with reasoning path

## 📝 Notes

- Rules are evaluated systematically, all applicable rules fire
- Backward chaining includes cycle detection to avoid infinite loops
- Depth-limited search prevents stack overflow
- Multiple faults can be diagnosed simultaneously
- System provides transparent reasoning for educational purposes

## 🎓 Lab Activity Context

This project demonstrates key AI concepts:
- **Symbolic AI**: Knowledge representation using logic
- **Expert Systems**: Encoding domain expertise as rules
- **Inference Algorithms**: Forward and backward chaining comparison
- **Practical Application**: Real-world diagnostic problem solving
- **Knowledge Engineering**: Structuring domain knowledge effectively

## 🚀 Potential Enhancements

- Add probabilistic reasoning with confidence scores
- Implement learning from diagnostic outcomes
- Natural language symptom input
- Integration with repair procedure database
- Uncertainty handling with fuzzy logic
- Multi-level diagnostic hierarchy

## 📄 License

Educational project for AI/Computer Science coursework.

---

**Developed as part of AI Lab Activities**
