# Smart Waste Collection Routing System

An AI-powered route optimization system for waste collection using pathfinding algorithms and interactive map visualization.

## 📋 Overview

This project simulates an intelligent waste collection routing system that optimizes garbage truck routes using AI pathfinding algorithms. It features real-time map visualization with LeafletJS, multiple optimization algorithms, and comprehensive performance analytics.

## ✨ Features

- **Interactive Map Interface**: Real-time visualization using LeafletJS
- **Multiple Pathfinding Algorithms**:
  - **Nearest Neighbor (Greedy)**: Fast, simple heuristic approach
  - **2-Opt Optimization**: Local search improvement algorithm
  - **Simulated Annealing**: Probabilistic optimization technique
- **Dynamic Bin Management**: 
  - Add/remove waste bins interactively
  - Set fill levels and priority
  - Visual bin status indicators
- **Route Optimization**: Automatic calculation of optimal collection routes
- **Performance Analytics**: Distance, time, and efficiency metrics
- **Real-time Route Visualization**: Animated route display on map
- **Comprehensive Report**: Detailed project documentation and algorithm analysis

## 🎯 AI/Optimization Concepts Demonstrated

1. **Traveling Salesman Problem (TSP)**: Classic optimization problem
2. **Greedy Algorithms**: Nearest neighbor heuristic
3. **Local Search**: 2-Opt route improvement
4. **Simulated Annealing**: Meta-heuristic optimization with probability
5. **Heuristic Evaluation**: Distance-based decision making
6. **Graph Theory**: Route as graph traversal problem

## 🚀 How to Use

1. **Open the Application**: Open `multiple.html` in a web browser
2. **View the Map**: Interactive map shows depot and waste bins
3. **Add Bins**: 
   - Click "Add Bin" button
   - Click on map to place new waste bins
   - Set fill level and priority
4. **Select Algorithm**: Choose optimization method:
   - Nearest Neighbor (fast, good results)
   - 2-Opt (better optimization, slower)
   - Simulated Annealing (best results, slowest)
5. **Calculate Route**: Click "Calculate Route" to optimize
6. **View Results**:
   - Animated route on map
   - Distance and time metrics
   - Bin collection order
   - Performance comparison
7. **Read Report**: Switch to "Project Report" tab for detailed documentation

## 💻 Technical Implementation

### Core Algorithms

#### 1. Nearest Neighbor (Greedy)
```javascript
Start at depot
While bins remain:
  Find nearest uncollected bin
  Travel to that bin
  Mark as collected
Return to depot
```
- **Time Complexity**: O(n²)
- **Advantage**: Fast, simple to implement
- **Disadvantage**: May not find optimal solution

#### 2. 2-Opt Optimization
```javascript
Start with initial route
Repeat:
  For each pair of edges:
    Try swapping edges
    If improvement found:
      Accept swap
Until no improvement possible
```
- **Time Complexity**: O(n²) per iteration
- **Advantage**: Improves existing routes significantly
- **Disadvantage**: Can get stuck in local optima

#### 3. Simulated Annealing
```javascript
Start with initial solution
Set initial temperature
While temperature > threshold:
  Generate neighbor solution
  Calculate energy difference
  If better OR passes probability test:
    Accept new solution
  Reduce temperature
Return best solution found
```
- **Time Complexity**: O(n × iterations)
- **Advantage**: Can escape local optima, finds near-optimal solutions
- **Disadvantage**: Slower, requires parameter tuning

### Distance Calculation

Uses **Haversine Formula** for accurate geographic distance:
```javascript
distance = 2 × R × arcsin(√(sin²(Δφ/2) + cos(φ1) × cos(φ2) × sin²(Δλ/2)))
```
Where R = Earth's radius (6371 km)

## 📊 Algorithm Comparison

| Algorithm | Speed | Quality | Use Case |
|-----------|-------|---------|----------|
| Nearest Neighbor | ⚡⚡⚡ Fast | ⭐⭐ Good | Quick routing, many bins |
| 2-Opt | ⚡⚡ Medium | ⭐⭐⭐ Better | Route refinement |
| Simulated Annealing | ⚡ Slow | ⭐⭐⭐⭐ Best | Critical optimization |

## 🛠️ Technologies Used

- **HTML5**: Structure and layout
- **CSS3/TailwindCSS**: Modern, responsive styling
- **JavaScript (ES6+)**: Core logic and algorithms
- **LeafletJS**: Interactive map visualization
- **Leaflet Routing Machine**: Route display on map
- **OpenStreetMap**: Map tile provider

## 📁 File Structure

```
GarbageCollector/
├── index.html        # Main application (all-in-one file)
└── README.md            # This file
```

## 🗺️ Interactive Features

### Live Demo Tab
- **Map Controls**: Zoom, pan, fullscreen
- **Bin Management**: Add, remove, edit bins
- **Route Display**: Animated polyline showing collection path
- **Metrics Dashboard**: Real-time statistics
- **Algorithm Selector**: Compare different approaches

### Project Report Tab
- **Problem Statement**: TSP background and motivation
- **Algorithm Explanations**: Detailed descriptions
- **Implementation Details**: Code structure and logic
- **Performance Analysis**: Comparative results
- **Use Cases**: Real-world applications

## 🎮 User Interactions

1. **Add Bin Mode**: Click map to place new waste bins
2. **Remove Bin**: Click existing bin marker to delete
3. **Calculate Route**: Optimize collection path
4. **Clear Route**: Reset visualization
5. **Algorithm Switch**: Try different optimization methods
6. **View Metrics**: See distance, time, efficiency

## 📈 Performance Metrics

- **Total Distance**: Sum of all route segments (km)
- **Estimated Time**: Based on average speed (30 km/h)
- **Bins Collected**: Number of stops on route
- **Route Efficiency**: Comparison to straight-line distance
- **Algorithm Runtime**: Computation time in milliseconds

## 🎨 Visual Elements

- **Depot (Green)**: Starting/ending point
- **Waste Bins (Orange)**: Collection points
- **Route (Blue)**: Optimized collection path
- **Markers**: Custom icons with labels
- **Fill Level Indicators**: Visual bin status

## 🌍 Real-World Applications

1. **Municipal Waste Management**: City garbage collection optimization
2. **Logistics Planning**: Delivery route optimization
3. **Service Industries**: Maintenance, meter reading routes
4. **Emergency Services**: Optimal patrol routes
5. **Transportation**: School bus routing, taxi dispatch

## 🔍 Algorithm Deep Dive

### Traveling Salesman Problem (TSP)
- **Definition**: Find shortest route visiting all locations exactly once
- **Complexity**: NP-hard problem (no polynomial-time exact solution for large n)
- **Approach**: Use heuristics and meta-heuristics for practical solutions

### Why These Algorithms?

1. **Nearest Neighbor**: Baseline greedy approach
2. **2-Opt**: Proven local search method
3. **Simulated Annealing**: Advanced meta-heuristic that balances exploration and exploitation

## 📝 Notes

- Map requires internet connection for tiles
- Best viewed in modern browsers (Chrome, Firefox, Edge)
- Performance depends on number of bins
- Simulated annealing parameters can be tuned for better results
- Geographic coordinates use WGS84 standard

## 🎓 Lab Activity Context

This project demonstrates:
- **Optimization Algorithms**: Solving real-world routing problems
- **AI Search Methods**: Greedy, local search, meta-heuristics
- **Graph Theory**: Practical application of TSP
- **Heuristic Design**: Trading optimality for efficiency
- **Interactive Visualization**: Making algorithms tangible

## 🚀 Potential Enhancements

- Vehicle capacity constraints
- Time windows for collection
- Multiple vehicle routing
- Traffic consideration
- Dynamic re-routing
- Historical data learning
- Predictive bin fill levels
- Integration with IoT sensors

## 📚 Educational Value

Students learn:
- Heuristic algorithm design
- Trade-offs between speed and quality
- Practical optimization techniques
- Geographic data handling
- Interactive web application development
- Performance analysis and comparison

## 📄 License

Educational project for AI/Computer Science coursework.

---

**Developed as part of AI Lab Activities**
