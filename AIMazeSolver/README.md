# AI Maze Pathfinding - Interactive Report

A comprehensive interactive report and demonstration of AI pathfinding algorithms including BFS, DFS, A*, and Greedy Best-First Search applied to maze solving.

## 📋 Overview

This project provides an educational, interactive exploration of four fundamental AI pathfinding algorithms. It includes visual demonstrations, performance comparisons, algorithm explanations, and live maze-solving capabilities. The project bridges theory and practice by showing how these algorithms work on both conceptual and practical levels.

## ✨ Features

- **Four Pathfinding Algorithms**:
  - **BFS (Breadth-First Search)**: Guarantees shortest path
  - **DFS (Depth-First Search)**: Memory-efficient exploration
  - **A* (A-Star)**: Optimal pathfinding with heuristics
  - **Greedy Best-First**: Fast heuristic-based search
- **Interactive Algorithm Explorer**: Learn about each algorithm's characteristics
- **Live Demo**: Visual maze solving with step-by-step animation
- **Performance Comparison**: Charts and metrics comparing all algorithms
- **Code Breakdown**: Detailed explanation of implementation
- **Customizable Mazes**: Adjust size and complexity
- **Real-time Visualization**: See algorithms in action

## 🎯 AI Concepts Demonstrated

1. **Uninformed Search**: BFS and DFS exploration without heuristics
2. **Informed Search**: A* and Greedy using heuristic functions
3. **Graph Traversal**: Systematic exploration of state space
4. **Heuristic Design**: Manhattan distance for pathfinding
5. **Optimality vs Speed**: Trade-offs in algorithm selection
6. **Data Structures**: Queue, Stack, Priority Queue applications

## 🚀 How to Use

1. **Open the Application**: Open `ghost-maze.html` in a web browser
2. **Navigate Sections**:
   - **Overview**: Project background and motivation
   - **Algorithm Explorer**: Click cards to learn about each algorithm
   - **Code Breakdown**: See implementation details
   - **Live Demo**: Interactive maze solver
3. **Live Demo Usage**:
   - Select maze size (Small/Medium/Large)
   - Choose algorithm (BFS/DFS/A*/Greedy)
   - Click "Generate New Maze"
   - Click "Solve Maze" to watch algorithm in action
   - View performance metrics (time, nodes explored, path length)
4. **Compare Algorithms**: Run different algorithms on same maze

## 💻 Algorithm Details

### 1. Breadth-First Search (BFS)
```python
frontier = Queue([start])
explored = set()

while frontier not empty:
    current = frontier.dequeue()
    if current == goal:
        return path
    
    for neighbor in get_neighbors(current):
        if neighbor not explored:
            frontier.enqueue(neighbor)
            explored.add(neighbor)
```

**Characteristics**:
- **Data Structure**: Queue (FIFO)
- **Completeness**: Yes (always finds a solution if one exists)
- **Optimality**: Yes (finds shortest path in unweighted graphs)
- **Time Complexity**: O(V + E)
- **Space Complexity**: O(V)
- **Best For**: Finding shortest path, small to medium mazes

### 2. Depth-First Search (DFS)
```python
frontier = Stack([start])
explored = set()

while frontier not empty:
    current = frontier.pop()
    if current == goal:
        return path
    
    for neighbor in get_neighbors(current):
        if neighbor not explored:
            frontier.push(neighbor)
            explored.add(neighbor)
```

**Characteristics**:
- **Data Structure**: Stack (LIFO)
- **Completeness**: No (can get stuck in infinite paths)
- **Optimality**: No (may not find shortest path)
- **Time Complexity**: O(V + E)
- **Space Complexity**: O(h) where h is max depth
- **Best For**: Memory-constrained scenarios, exploring all solutions

### 3. A* (A-Star)
```python
frontier = PriorityQueue()
frontier.add(start, priority=0)
came_from = {}
cost_so_far = {start: 0}

while frontier not empty:
    current = frontier.get()
    if current == goal:
        return reconstruct_path(came_from, current)
    
    for neighbor in get_neighbors(current):
        new_cost = cost_so_far[current] + 1
        if neighbor not in cost_so_far or new_cost < cost_so_far[neighbor]:
            cost_so_far[neighbor] = new_cost
            priority = new_cost + heuristic(neighbor, goal)
            frontier.add(neighbor, priority)
            came_from[neighbor] = current
```

**Characteristics**:
- **Data Structure**: Priority Queue
- **Evaluation Function**: f(n) = g(n) + h(n)
  - g(n) = cost from start to n
  - h(n) = estimated cost from n to goal (Manhattan distance)
- **Completeness**: Yes
- **Optimality**: Yes (with admissible heuristic)
- **Time Complexity**: O(E) with good heuristic
- **Space Complexity**: O(V)
- **Best For**: Optimal pathfinding with known goal location

### 4. Greedy Best-First Search
```python
frontier = PriorityQueue()
frontier.add(start, priority=heuristic(start, goal))
explored = set()

while frontier not empty:
    current = frontier.get()
    if current == goal:
        return path
    
    for neighbor in get_neighbors(current):
        if neighbor not explored:
            priority = heuristic(neighbor, goal)
            frontier.add(neighbor, priority)
            explored.add(neighbor)
```

**Characteristics**:
- **Data Structure**: Priority Queue
- **Evaluation Function**: f(n) = h(n) only
- **Completeness**: No (can get stuck)
- **Optimality**: No (doesn't guarantee shortest path)
- **Time Complexity**: O(E)
- **Space Complexity**: O(V)
- **Best For**: Fast pathfinding when optimality not critical

## 📊 Performance Comparison

| Algorithm | Shortest Path? | Nodes Explored | Speed | Memory | Use Case |
|-----------|---------------|----------------|-------|--------|----------|
| **BFS** | ✅ Yes | High | Medium | High | Unweighted shortest path |
| **DFS** | ❌ No | Variable | Fast | Low | Deep exploration |
| **A*** | ✅ Yes | Low | Fast | Medium | Optimal + efficient |
| **Greedy** | ❌ No | Low | Very Fast | Medium | Quick approximate path |

## 🛠️ Technologies Used

- **HTML5**: Structure and semantic layout
- **CSS3/TailwindCSS**: Modern, responsive styling
- **Vanilla JavaScript**: Algorithm implementations
- **Chart.js**: Performance visualization charts
- **Canvas API**: Maze rendering and animation

## 📁 File Structure

```
MazeSolver/
├── ghost-maze.html      # Complete interactive report & demo
├── script.js            # Algorithm implementations (embedded)
├── styles.css           # Custom styles (embedded)
└── README.md            # This file
```

## 🎨 Visual Features

- **Algorithm Cards**: Interactive cards with expandable details
- **Live Maze Visualization**: 
  - White cells: Open paths
  - Black cells: Walls
  - Green cell: Start position
  - Red cell: Goal position
  - Yellow cells: Explored nodes
  - Blue path: Solution path
- **Performance Charts**: Bar and line charts comparing algorithms
- **Smooth Animations**: Gradual path discovery visualization
- **Responsive Design**: Works on desktop and tablet

## 🧮 Heuristic Function

**Manhattan Distance** (for A* and Greedy):
```python
h(n) = |n.x - goal.x| + |n.y - goal.y|
```

This heuristic is:
- **Admissible**: Never overestimates actual cost (for A* optimality)
- **Consistent**: Satisfies triangle inequality
- **Appropriate**: For grid-based movement (4-directional)

## 🎓 Educational Value

### Concepts Covered:
1. **Search Space**: Representing problems as graphs
2. **Frontier Management**: Queue, Stack, Priority Queue usage
3. **Explored Set**: Avoiding redundant exploration
4. **Path Reconstruction**: Backtracking from goal to start
5. **Heuristic Design**: Estimating distance to goal
6. **Trade-offs**: Speed vs optimality vs memory

### Learning Outcomes:
- Understand different search strategies
- Compare uninformed vs informed search
- Recognize when to use each algorithm
- Appreciate importance of heuristics
- Implement graph traversal algorithms

## 🔍 Maze Generation

Mazes are generated using randomized algorithm:
1. Initialize grid with all walls
2. Randomly place start and goal
3. Use recursive backtracking or random walk
4. Ensure path exists between start and goal
5. Add random obstacles for complexity

## 📝 Notes

- Animations can be paused/resumed (future enhancement)
- Larger mazes show performance differences more clearly
- A* typically explores fewest nodes while guaranteeing optimality
- Greedy is fastest but may find suboptimal paths
- BFS always finds shortest path but explores many nodes
- DFS can find very long paths but uses less memory

## 🎓 Lab Activity Context

This project demonstrates:
- **AI Search Algorithms**: Core pathfinding techniques
- **Graph Theory**: Practical application of graph traversal
- **Algorithm Analysis**: Comparing performance characteristics
- **Heuristic Design**: Creating effective estimation functions
- **Interactive Learning**: Visualizing abstract concepts

## 🚀 Potential Enhancements

- Diagonal movement support
- Weighted edges (different terrain costs)
- Bidirectional search
- Jump Point Search optimization
- Multiple goals
- Dynamic obstacles
- Path smoothing
- Real-time pathfinding adjustments

## 🎮 Interactive Elements

- **Sticky Navigation**: Easy section jumping
- **Algorithm Cards**: Click to expand details
- **Mobile Dropdown**: Responsive navigation menu
- **Live Charts**: Interactive performance visualizations
- **Code Syntax Highlighting**: Readable algorithm pseudocode
- **Smooth Scrolling**: Enhanced user experience

## 📚 Use Cases

1. **Video Games**: NPC pathfinding, enemy AI
2. **Robotics**: Navigation and obstacle avoidance
3. **GPS Navigation**: Route planning
4. **Network Routing**: Packet routing in networks
5. **Puzzle Solving**: Automated puzzle solvers

## 📄 License

Educational project for AI/Computer Science coursework.

---

**Developed as part of AI Lab Activities**
