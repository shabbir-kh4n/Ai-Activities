# AI-Based Parking Assistant

Smart pathfinding system for optimal parking spot allocation using BFS and A* algorithms with real-time visualization.

## 📋 Overview

This project simulates an intelligent parking assistant that helps drivers find the closest available parking spot efficiently. Using AI pathfinding algorithms, the system calculates optimal routes through a parking lot, handles multiple cars, and provides visual simulation of the parking process.

## ✨ Features

- **Dual Pathfinding Algorithms**:
  - **BFS (Breadth-First Search)**: Guaranteed shortest path
  - **A* (A-Star)**: Optimized pathfinding with heuristics
- **Realistic Parking Lot Layout**:
  - Driving lanes (horizontal and vertical)
  - Parking spots (free and occupied)
  - Entry point for vehicles
- **Multiple Car Management**:
  - Add multiple cars to parking queue
  - Park cars one at a time or all at once
  - Visual car representations with emojis
- **Interactive Simulation**:
  - Adjustable grid size (8x8, 12x12, 16x16)
  - Configurable occupancy rate (30%-80%)
  - Real-time path visualization
  - Animated car movement
- **Performance Metrics**:
  - Path length calculation
  - Nodes explored tracking
  - Distance to parking spot
  - Success/failure statistics

## 🎯 AI/Optimization Concepts Demonstrated

1. **Pathfinding Algorithms**: BFS and A* for optimal route finding
2. **Graph Traversal**: Navigating grid-based environments
3. **Heuristic Search**: Manhattan distance for A* optimization
4. **State Space Search**: Finding available parking in complex layouts
5. **Multi-Agent Simulation**: Managing multiple vehicles
6. **Real-time Planning**: Dynamic path calculation

## 🚀 How to Use

### Basic Usage
1. **Open the Application**: Open `index.html` in a web browser
2. **Select Algorithm**: Choose BFS or A* from dropdown
3. **Configure Settings**:
   - Select grid size (Small/Medium/Large)
   - Adjust occupancy rate slider (30%-80%)
4. **Generate Layout**: Click "Generate New Layout" to create parking lot
5. **Add Cars**: 
   - Enter number of cars (1-20)
   - Click "Add Cars to Queue"
6. **Park Cars**:
   - Click "Park Next Car" to park one car
   - Click "Park All Cars" to park entire queue
7. **View Results**: See parking statistics and metrics

### Multiple Cars Scenario
1. Generate a parking lot with 60% occupancy
2. Add 5 cars to the queue
3. Watch as each car:
   - Enters from the entry point
   - Finds nearest available spot
   - Follows optimal path through lanes
   - Parks and occupies the spot
4. View cumulative statistics

## 💻 Technical Implementation

### Parking Lot Structure

```
Grid Cell Types:
0 = Free parking spot (white)
1 = Occupied parking spot (gray)
2 = Entry point (green with car)
3 = Horizontal driving lane (light blue)
4 = Vertical driving lane (light blue)
```

### Pathfinding Algorithms

#### BFS (Breadth-First Search)
```javascript
function BFS(start, grid):
    queue = [start]
    explored = set()
    parent = {}
    
    while queue not empty:
        current = queue.shift()
        
        if current is free parking spot:
            return reconstruct_path(parent, current)
        
        for neighbor in get_valid_neighbors(current):
            if neighbor not explored:
                queue.push(neighbor)
                explored.add(neighbor)
                parent[neighbor] = current
    
    return null  // No parking found
```

**Characteristics**:
- Explores level by level
- Guarantees shortest path
- More nodes explored
- Better for dense parking lots

#### A* (A-Star)
```javascript
function AStar(start, grid):
    openSet = PriorityQueue([start])
    cameFrom = {}
    gScore = {start: 0}
    fScore = {start: heuristic(start, goal)}
    
    while openSet not empty:
        current = openSet.pop_lowest_fScore()
        
        if current is free parking spot:
            return reconstruct_path(cameFrom, current)
        
        for neighbor in get_valid_neighbors(current):
            tentative_gScore = gScore[current] + 1
            
            if tentative_gScore < gScore[neighbor]:
                cameFrom[neighbor] = current
                gScore[neighbor] = tentative_gScore
                fScore[neighbor] = tentative_gScore + heuristic(neighbor)
                openSet.add(neighbor, fScore[neighbor])
    
    return null
```

**Characteristics**:
- Uses heuristic for efficiency
- Explores fewer nodes
- Still finds optimal path
- Better for sparse parking lots

### Movement Rules

**Valid Movements**:
- Entry point → Driving lanes
- Driving lanes → Adjacent lanes
- Driving lanes → Parking spots
- Cannot move through occupied spots
- Cannot cut across diagonally

### Heuristic Function

**Manhattan Distance** (for A*):
```javascript
h(cell) = min(|cell.x - spot.x| + |cell.y - spot.y|) 
          for all available spots
```

## 📊 Performance Comparison

| Algorithm | Shortest Path? | Nodes Explored | Speed | Best Use Case |
|-----------|---------------|----------------|-------|---------------|
| **BFS** | ✅ Yes | High | Medium | Dense lots, guaranteed optimality |
| **A*** | ✅ Yes | Low | Fast | Sparse lots, faster computation |

## 🛠️ Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Custom styling and animations
- **Vanilla JavaScript**: Core logic and algorithms
- **Canvas API**: Grid rendering and car animation
- **ES6 Classes**: Object-oriented design

## 📁 File Structure

```
ParkingAssistant/
├── index.html          # Main HTML interface
├── script.js           # Core logic and algorithms
├── styles.css          # Styling and animations
└── README.md           # This file
```

## 🎨 Visual Elements

### Color Coding
- **White**: Available parking spots
- **Gray**: Occupied parking spots
- **Light Blue**: Driving lanes
- **Green**: Entry point
- **Yellow**: Path being explored
- **Blue**: Final path to parking
- **Car Emojis**: 🚗 🚙 🚕 🚐 🚓 🚔 🚑 🚒 🚎 🏎️ 🚘 🚖

### Animations
- Smooth car movement along path
- Path highlighting during search
- Real-time queue visualization
- Statistics counter updates

## 🎮 Interactive Features

- **Live Grid Generation**: Random parking lot layouts
- **Occupancy Control**: Slider to adjust parking density
- **Car Queue Display**: Visual representation of waiting cars
- **Real-time Statistics**:
  - Total cars parked
  - Success rate
  - Average path length
  - Total distance traveled
- **Step-by-step Parking**: Watch individual car movements
- **Batch Parking**: Process entire queue automatically

## 📊 Statistics Tracked

1. **Cars Parked Successfully**: Total successful parking operations
2. **Failed Attempts**: Cases with no available spots
3. **Average Path Length**: Mean distance traveled
4. **Nodes Explored**: Search efficiency metric
5. **Total Distance**: Cumulative travel distance
6. **Success Rate**: Percentage of successful parkings

## 🔍 Algorithm Details

### Why BFS?
- **Completeness**: Always finds a solution if one exists
- **Optimality**: Guarantees shortest path in unweighted grid
- **Reliability**: Consistent performance

### Why A*?
- **Efficiency**: Explores fewer nodes with heuristic guidance
- **Optimality**: Still finds shortest path
- **Speed**: Faster for larger grids
- **Smart**: Prioritizes promising directions

### Comparison
- **Small lots**: Both perform similarly
- **Large lots**: A* is significantly faster
- **High occupancy**: BFS more thorough
- **Low occupancy**: A* finds spots quicker

## 🎓 Educational Value

### Concepts Learned:
1. **Pathfinding Algorithms**: Real-world application of AI search
2. **Graph Representation**: Modeling physical space as graph
3. **Heuristic Design**: Creating effective estimation functions
4. **Queue Management**: Handling multiple requests
5. **State Space Search**: Finding goals in complex environments
6. **Algorithm Comparison**: Understanding trade-offs

### Practical Skills:
- Implementing classic AI algorithms
- Canvas-based visualization
- Event-driven programming
- Performance optimization
- User interface design

## 🌍 Real-World Applications

1. **Smart Parking Systems**: Automated parking guidance in malls/airports
2. **Warehouse Management**: Robot path planning for item retrieval
3. **Hospital Systems**: Ambulance parking optimization
4. **Urban Planning**: Parking facility design and analysis
5. **Ride Sharing**: Efficient pickup/dropoff location finding

## 🚀 Potential Enhancements

- **Reserved Parking**: VIP/handicapped spot priorities
- **Real-time Updates**: Dynamic spot availability
- **Parking Duration**: Time-based spot allocation
- **Cost Optimization**: Distance vs parking fee trade-off
- **Multiple Entries**: Multiple entry/exit points
- **3D Parking**: Multi-level parking structures
- **Historical Data**: Learning popular areas
- **Navigation Integration**: Turn-by-turn directions

## 📝 Notes

- Animation speed is fixed to "ultra fast" for quick demonstrations
- Maximum 20 cars can be queued at once
- Grid regeneration clears all parked cars
- BFS and A* both guarantee shortest path, but A* is more efficient
- System handles "no parking available" scenarios gracefully

## 🎓 Lab Activity Context

This project demonstrates:
- **AI Pathfinding**: Core search algorithms in practical scenario
- **Smart Systems**: Automated decision making for efficiency
- **Algorithm Analysis**: Comparing different approaches
- **Interactive Simulation**: Visualizing AI in action
- **Problem Solving**: Applying AI to everyday problems

## 🎯 Problem Statement

**Challenge**: Finding a parking spot in crowded lots is time-consuming and frustrating. Drivers waste fuel and time searching randomly.

**Solution**: AI-based system that:
- Locates nearest available spot instantly
- Calculates optimal route through lot
- Minimizes travel distance
- Handles multiple vehicles efficiently

**Impact**: Reduced search time, fuel savings, improved user experience, better lot utilization

## 📄 License

Educational project for AI/Computer Science coursework.

---

**Developed as part of AI Lab Activities**
