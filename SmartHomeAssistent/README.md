# Smart Home Assistant

An AI-powered smart home automation system using logic-based reasoning with forward and backward chaining inference.

## 📋 Overview

This project implements an intelligent home automation system that uses symbolic AI and logic programming to control home devices. The system employs forward chaining (data-driven) and backward chaining (goal-driven) inference to automatically manage lights, heating, air conditioning, and energy consumption based on environmental conditions and user preferences.

## ✨ Features

- **Logic-Based Inference Engine**: Rule-based reasoning for device control
- **Dual Inference Methods**:
  - **Forward Chaining**: Automatically infer actions from sensor data
  - **Backward Chaining**: Prove why specific actions were taken
- **Smart Device Control**:
  - Automatic light control based on motion and time
  - Temperature-based heating/AC management
  - Energy usage monitoring and alerts
- **Interactive Web Interface**: Real-time fact input and action visualization
- **Proof Visualization**: See complete reasoning chains for any conclusion
- **RESTful API**: Flask-based backend for inference operations
- **Rule-Based Knowledge Base**: Logical rules encoding smart home behavior

## 🎯 AI/Logic Concepts Demonstrated

1. **Expert Systems**: Encoding domain knowledge as logical rules
2. **Forward Chaining**: Data-driven inference (reactive automation)
3. **Backward Chaining**: Goal-driven inference (explanation)
4. **Unification**: Pattern matching with variables
5. **Logic Programming**: First-order logic with predicates
6. **Knowledge Representation**: Facts and rules in symbolic form
7. **Automated Reasoning**: Deriving conclusions from premises

## 🚀 How to Use

### Setup
1. **Install Dependencies**:
   ```bash
   pip install flask
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

3. **Open Browser**: Navigate to `http://127.0.0.1:5000`

### Using the Interface

1. **Enter Initial Facts**: Add sensor readings and conditions
   ```
   Examples:
   - MotionDetected
   - NightTime
   - Temperature(LivingRoom, 16)
   - Temperature(Bedroom, 28)
   - EnergyUsageHigh
   ```

2. **Run Inference**: Click "Run Inference" to execute forward chaining
   - System derives all possible conclusions
   - Shows which devices to turn on/off
   - Displays energy alerts

3. **Get Proof**: Enter a goal to see why it was concluded
   ```
   Example Goal: TurnOn(Lights)
   System shows: MotionDetected ∧ NightTime → TurnOn(Lights)
   ```

4. **View Results**:
   - Initial facts entered
   - Derived facts from inference
   - Actions to be taken
   - Complete inference trace

## 💻 Technical Implementation

### Architecture

```
Frontend (HTML/JS)
      ↓ HTTP Request
Flask Web Server (app.py)
      ↓
Logic Engine (logic_engine.py)
      ↓
Knowledge Base (Rules)
```

### Core Components

#### 1. Logic Engine (`logic_engine.py`)

**Data Structures**:
```python
@dataclass
class Fact:
    predicate: str
    args: Tuple[Term, ...]
    
@dataclass
class Rule:
    premises: Tuple[Premise, ...]
    conclusion: Fact
```

**Forward Chaining**:
```python
def forward_chain():
    while True:
        new_facts = []
        for rule in rules:
            if all_premises_satisfied(rule):
                if conclusion not in facts:
                    facts.add(rule.conclusion)
                    new_facts.append(rule.conclusion)
        if not new_facts:
            break
    return new_facts
```

**Backward Chaining**:
```python
def backward_chain(goal):
    if goal in facts:
        return True
    
    for rule in rules:
        if rule.conclusion matches goal:
            if prove_all_premises(rule):
                return True
    return False
```

**Unification**:
```python
def unify(a, b, substitution):
    # Pattern matching with variables
    if a == b: return substitution
    if is_variable(a): return {**substitution, a: b}
    if is_variable(b): return {**substitution, b: a}
    return None
```

#### 2. Knowledge Base (Rules)

```python
# Rule 1: Motion + Night → Turn on lights
Rule(
    premises=(Fact("MotionDetected"), Fact("NightTime")),
    conclusion=Fact("TurnOn", ("Lights",))
)

# Rule 2: Temperature too cold → Turn on heater
Rule(
    premises=(Fact("Temperature", ("?Room", "?T")), ("<", "?T", 18)),
    conclusion=Fact("TurnOn", ("Heater", "?Room"))
)

# Rule 3: Temperature too hot → Turn on AC
Rule(
    premises=(Fact("Temperature", ("?Room", "?T")), (">", "?T", 26)),
    conclusion=Fact("TurnOn", ("AC", "?Room"))
)

# Rule 4: Heater on → Increase energy usage
Rule(
    premises=(Fact("TurnOn", ("Heater", "?Room")),),
    conclusion=Fact("IncreaseEnergyUsage")
)

# Rule 5: High energy → Alert user
Rule(
    premises=(Fact("EnergyUsageHigh"),),
    conclusion=Fact("Alert", ("User",))
)
```

#### 3. Flask API (`app.py`)

**Endpoints**:
- `GET /`: Serve web interface
- `POST /run-inference`: Execute forward chaining
- `POST /get-proof`: Execute backward chaining

## 📊 Example Scenarios

### Scenario 1: Automatic Lighting
```
Input Facts:
  - MotionDetected
  - NightTime

Forward Chaining:
  Step 1: MotionDetected ∧ NightTime → TurnOn(Lights)

Actions:
  ✓ Turn on Lights
```

### Scenario 2: Temperature Control
```
Input Facts:
  - Temperature(LivingRoom, 16)

Forward Chaining:
  Step 1: Temperature(LivingRoom, 16) ∧ 16 < 18 
          → TurnOn(Heater, LivingRoom)
  Step 2: TurnOn(Heater, LivingRoom) 
          → IncreaseEnergyUsage

Actions:
  ✓ Turn on Heater in LivingRoom
  ⚠ Energy Usage Increased
```

### Scenario 3: Multi-Room Climate
```
Input Facts:
  - Temperature(Bedroom, 28)
  - Temperature(Kitchen, 15)

Forward Chaining:
  Step 1: Temperature(Bedroom, 28) ∧ 28 > 26 
          → TurnOn(AC, Bedroom)
  Step 2: Temperature(Kitchen, 15) ∧ 15 < 18 
          → TurnOn(Heater, Kitchen)
  Step 3: TurnOn(Heater, Kitchen) 
          → IncreaseEnergyUsage

Actions:
  ✓ Turn on AC in Bedroom
  ✓ Turn on Heater in Kitchen
  ⚠ Energy Usage Increased
```

### Scenario 4: Energy Alert
```
Input Facts:
  - Temperature(Hall, 14)
  - Temperature(Bedroom, 16)
  - EnergyUsageHigh

Forward Chaining:
  Step 1: Temperature(Hall, 14) ∧ 14 < 18 
          → TurnOn(Heater, Hall)
  Step 2: Temperature(Bedroom, 16) ∧ 16 < 18 
          → TurnOn(Heater, Bedroom)
  Step 3: TurnOn(Heater, Hall) 
          → IncreaseEnergyUsage
  Step 4: TurnOn(Heater, Bedroom) 
          → IncreaseEnergyUsage
  Step 5: EnergyUsageHigh → Alert(User)

Actions:
  ✓ Turn on Heater in Hall
  ✓ Turn on Heater in Bedroom
  🔔 Alert User about high energy usage
```

## 🧠 Inference Details

### Forward Chaining (Data-Driven)
1. Start with known facts (sensor readings)
2. Find rules whose premises are satisfied
3. Add conclusions as new facts
4. Repeat until no new facts derived
5. Return all actions to take

**Advantages**:
- Reactive: responds to sensor changes
- Discovers all applicable actions
- Efficient for event-driven systems

### Backward Chaining (Goal-Driven)
1. Start with goal to prove (e.g., "Why lights on?")
2. Find rules that conclude the goal
3. Recursively prove rule premises
4. Return proof tree if successful

**Advantages**:
- Explanatory: shows reasoning
- Focused: only explores relevant paths
- Efficient for specific queries

## 🛠️ Technologies Used

- **Python 3.x**: Core language
- **Flask**: Web framework for API
- **Dataclasses**: Clean data structures
- **Type Hints**: Static type checking
- **HTML/CSS/JavaScript**: Frontend interface

## 📁 File Structure

```
SmartHomeAssistent/
├── app.py                 # Flask web server
├── logic_engine.py        # Inference engine
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Web interface
└── README.md             # This file
```

## 🎨 UI Features

- **Clean Interface**: Modern, card-based design
- **Real-time Feedback**: Instant inference results
- **Proof Visualization**: Tree-like proof display
- **Color-coded Actions**: Visual distinction of device types
- **Responsive Design**: Works on desktop and mobile
- **Interactive Input**: Easy fact and goal entry

## 📋 Fact Format

**Simple Facts** (no arguments):
```
MotionDetected
NightTime
EnergyUsageHigh
```

**Complex Facts** (with arguments):
```
Temperature(RoomName, Value)
TurnOn(Device, Location)
Alert(Target)
```

**Comparison Operators**:
```
("<", Variable, Value)
(">", Variable, Value)
```

## 🔍 How Unification Works

**Example**: Match `Temperature(LivingRoom, 16)` with rule pattern `Temperature(?Room, ?T)`

```python
Unification:
  ?Room = LivingRoom
  ?T = 16

Rule becomes:
  Temperature(LivingRoom, 16) ∧ 16 < 18 
  → TurnOn(Heater, LivingRoom)
```

## 🎓 Educational Value

### Concepts Covered:
1. **Symbolic AI**: Logic-based reasoning
2. **Expert Systems**: Encoding expertise as rules
3. **Inference Algorithms**: Forward and backward chaining
4. **Unification**: Pattern matching in logic programming
5. **Knowledge Representation**: Facts and rules
6. **Proof Trees**: Visualizing logical deduction

### Learning Outcomes:
- Implement inference engines from scratch
- Understand logic programming paradigms
- Design rule-based systems
- Build AI-powered web applications
- Apply symbolic AI to real-world problems

## 🌍 Real-World Applications

1. **Home Automation**: Smart thermostats, lighting systems
2. **Industrial Control**: Factory automation, safety systems
3. **Medical Diagnosis**: Expert medical systems
4. **Financial Systems**: Trading rules, risk assessment
5. **Network Management**: Automated configuration, fault detection

## 🚀 Potential Enhancements

- **Learning**: Adjust rules based on user preferences
- **Scheduling**: Time-based automation rules
- **Priorities**: Conflict resolution when rules compete
- **Uncertainty**: Probabilistic reasoning
- **Natural Language**: Voice command interface
- **IoT Integration**: Connect to real devices
- **User Profiles**: Personalized automation per user
- **Machine Learning**: Predict user behavior

## 📝 Notes

- Python 3.7+ required for dataclasses
- Variables in rules must start with `?`
- Facts are case-sensitive
- Rules are evaluated in order but all fire if applicable
- Backward chaining prevents infinite loops with cycle detection

## 🎓 Lab Activity Context

This project demonstrates:
- **Logic-Based AI**: Symbolic reasoning for automation
- **Expert Systems**: Rule-based decision making
- **Inference Engines**: Forward and backward chaining
- **Knowledge Engineering**: Structuring domain knowledge
- **Practical AI**: Applying AI to home automation

## 🐛 Troubleshooting

**Issue**: Server won't start
- Solution: Ensure Flask is installed (`pip install flask`)

**Issue**: No actions derived
- Solution: Check fact format, ensure variables start with `?` in rules

**Issue**: Backward chaining fails
- Solution: Verify goal format matches fact predicates exactly

## 📄 License

Educational project for AI/Computer Science coursework.

---

**Developed as part of AI Lab Activities**
