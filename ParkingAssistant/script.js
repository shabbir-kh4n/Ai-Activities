// Parking Assistant Configuration
class ParkingAssistant {
    constructor() {
        this.canvas = document.getElementById('parkingGrid');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 12;
        this.cellSize = 50;
        this.grid = [];
        this.entryPoint = null;
        this.targetSpot = null;
        this.path = [];
        this.explored = [];
        this.carEmojis = ['🚗', '🚙', '🚕', '🚐', '🚓', '🚔', '🚑', '🚒', '🚎', '🏎️', '🚘', '🚖'];
        this.occupiedCars = {}; // Store which car emoji is in which spot
        this.waitingCars = []; // Queue of cars waiting to park
        this.currentCarIndex = 0;
        this.totalCarsParked = 0;
        this.isParking = false;
        this.animatingCar = null; // For car movement animation
        this.carPosition = null; // Current position during animation
        this.animationSpeed = 10; // Fixed to ultra fast speed
        
        this.setupCanvas();
        this.initializeEventListeners();
        this.generateGrid();
    }
    
    setupCanvas() {
        this.canvas.width = this.gridSize * this.cellSize;
        this.canvas.height = this.gridSize * this.cellSize;
        this.ctx.imageSmoothingEnabled = true;
    }
    
    initializeEventListeners() {
        document.getElementById('algorithm').addEventListener('change', () => {
            this.resetSearch();
        });
        
        document.getElementById('gridSize').addEventListener('change', (e) => {
            const sizes = { small: 8, medium: 12, large: 16 };
            this.gridSize = sizes[e.target.value];
            this.cellSize = Math.min(50, 650 / this.gridSize);
            this.setupCanvas();
            this.generateGrid();
        });
        
        document.getElementById('occupancy').addEventListener('input', (e) => {
            document.getElementById('occupancyValue').textContent = e.target.value + '%';
        });
        
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateGrid();
        });
        
        document.getElementById('addCarsBtn').addEventListener('click', () => {
            this.addMultipleCars();
        });
        
        document.getElementById('parkAllBtn').addEventListener('click', () => {
            this.parkAllCars();
        });
        
        document.getElementById('parkNextBtn').addEventListener('click', () => {
            this.parkNextCar();
        });
    }
    
    generateGrid() {
        const occupancy = parseInt(document.getElementById('occupancy').value) / 100;
        this.grid = [];
        this.occupiedCars = {};
        
        // Create a realistic parking lot layout
        // 0 = free parking spot
        // 1 = occupied parking spot
        // 2 = entry point (car)
        // 3 = driving lane (horizontal)
        // 4 = driving lane (vertical)
        
        for (let i = 0; i < this.gridSize; i++) {
            this.grid[i] = [];
            for (let j = 0; j < this.gridSize; j++) {
                // Pattern: Lane, Parking, Parking, Lane, Lane, Parking, Parking, Lane...
                // Create horizontal driving lanes at specific intervals
                const rowMod = i % 4;
                if (rowMod === 0 || rowMod === 3) {
                    this.grid[i][j] = 3; // horizontal driving lane
                }
                // Create vertical driving lanes
                else if (j === 0 || j === Math.floor(this.gridSize / 2) || j === this.gridSize - 1) {
                    this.grid[i][j] = 4; // vertical driving lane
                }
                // Parking spots (rows 1 and 2 between lanes)
                else {
                    const isOccupied = Math.random() < occupancy;
                    this.grid[i][j] = isOccupied ? 1 : 0;
                    
                    // Assign random car emoji to occupied spots
                    if (isOccupied) {
                        const carIndex = Math.floor(Math.random() * this.carEmojis.length);
                        this.occupiedCars[`${j},${i}`] = this.carEmojis[carIndex];
                    }
                }
            }
        }
        
        this.entryPoint = { x: 0, y: 1 };
        this.grid[1][0] = 2;
        
        this.resetSearch();
        this.drawGrid();
    }
    
    resetSearch() {
        this.path = [];
        this.explored = [];
        this.targetSpot = null;
        this.waitingCars = [];
        this.currentCarIndex = 0;
        this.totalCarsParked = 0;
        this.isParking = false;
        this.animatingCar = null;
        this.carPosition = null;
        this.drawGrid();
        this.updateCarQueue();
        
        document.getElementById('algorithmUsed').textContent = '-';
        document.getElementById('pathLength').textContent = '-';
        document.getElementById('nodesExplored').textContent = '-';
        document.getElementById('executionTime').textContent = '-';
        document.getElementById('resultMessage').textContent = '';
        document.getElementById('resultMessage').className = 'result-message';
    }
    
    addMultipleCars() {
        const numCars = parseInt(document.getElementById('numCars').value);
        this.waitingCars = [];
        
        for (let i = 0; i < numCars; i++) {
            const carEmoji = this.carEmojis[Math.floor(Math.random() * this.carEmojis.length)];
            this.waitingCars.push(carEmoji);
        }
        
        this.currentCarIndex = 0;
        this.totalCarsParked = 0;
        this.updateCarQueue();
        
        const message = document.getElementById('resultMessage');
        message.textContent = `✓ Added ${numCars} cars to the queue!`;
        message.className = 'result-message success show';
    }
    
    updateCarQueue() {
        const queueDiv = document.getElementById('carQueue');
        queueDiv.innerHTML = '';
        
        if (this.waitingCars.length === 0) {
            queueDiv.innerHTML = '<p style="color: #999;">No cars in queue</p>';
            return;
        }
        
        const queueInfo = document.createElement('div');
        queueInfo.style.marginBottom = '10px';
        queueInfo.innerHTML = `<strong>Cars in Queue: ${this.waitingCars.length - this.currentCarIndex} | Parked: ${this.totalCarsParked}</strong>`;
        queueDiv.appendChild(queueInfo);
        
        const carsContainer = document.createElement('div');
        carsContainer.style.display = 'flex';
        carsContainer.style.flexWrap = 'wrap';
        carsContainer.style.gap = '10px';
        
        this.waitingCars.forEach((car, index) => {
            const carDiv = document.createElement('div');
            carDiv.style.fontSize = '2rem';
            carDiv.style.padding = '10px';
            carDiv.style.borderRadius = '5px';
            carDiv.style.border = '2px solid #ddd';
            
            if (index < this.currentCarIndex) {
                // Already parked
                carDiv.style.opacity = '0.3';
                carDiv.style.background = '#d4edda';
                carDiv.innerHTML = car + '<br><small style="font-size: 0.5rem; color: #155724;">Parked</small>';
            } else if (index === this.currentCarIndex) {
                // Current car
                carDiv.style.background = '#fff3cd';
                carDiv.style.border = '2px solid #ffc107';
                carDiv.style.fontWeight = 'bold';
                carDiv.innerHTML = car + '<br><small style="font-size: 0.5rem; color: #856404;">Current</small>';
            } else {
                // Waiting
                carDiv.style.background = '#f8f9fa';
                carDiv.innerHTML = car + '<br><small style="font-size: 0.5rem; color: #666;">Waiting</small>';
            }
            
            carsContainer.appendChild(carDiv);
        });
        
        queueDiv.appendChild(carsContainer);
    }
    
    async parkNextCar() {
        if (this.isParking) {
            const message = document.getElementById('resultMessage');
            message.textContent = '⚠ Please wait, parking in progress...';
            message.className = 'result-message error show';
            return;
        }
        
        if (this.currentCarIndex >= this.waitingCars.length) {
            const message = document.getElementById('resultMessage');
            message.textContent = '✓ All cars have been parked!';
            message.className = 'result-message success show';
            return;
        }
        
        this.isParking = true;
        const currentCar = this.waitingCars[this.currentCarIndex];
        
        await this.findParkingSpot();
        
        if (this.targetSpot && this.path.length > 0) {
            await this.animateCarMovement(this.path, currentCar);
            
            const key = `${this.targetSpot.x},${this.targetSpot.y}`;
            this.occupiedCars[key] = currentCar;
            this.grid[this.targetSpot.y][this.targetSpot.x] = 1;
            this.totalCarsParked++;
            this.currentCarIndex++;
            
            await this.sleep(Math.max(200, 500 - (this.animationSpeed * 30)));
            this.path = [];
            this.explored = [];
            this.targetSpot = null;
            this.drawGrid();
            
            this.updateCarQueue();
            
            const message = document.getElementById('resultMessage');
            if (this.currentCarIndex < this.waitingCars.length) {
                message.textContent = `✓ Car ${this.currentCarIndex} parked! ${this.waitingCars.length - this.currentCarIndex} cars remaining.`;
            } else {
                message.textContent = `🎉 All ${this.totalCarsParked} cars have been successfully parked!`;
            }
            message.className = 'result-message success show';
        }
        
        this.isParking = false;
    }
    
    async parkAllCars() {
        if (this.isParking) {
            return;
        }
        
        if (this.currentCarIndex >= this.waitingCars.length) {
            const message = document.getElementById('resultMessage');
            message.textContent = '✓ All cars have been parked!';
            message.className = 'result-message success show';
            return;
        }
        
        while (this.currentCarIndex < this.waitingCars.length) {
            await this.parkNextCar();
            
            // If parking failed (no spot found), break
            if (this.isParking === false && this.currentCarIndex < this.waitingCars.length && 
                this.grid.flat().filter(cell => cell === 0).length === 0) {
                const message = document.getElementById('resultMessage');
                message.textContent = `⚠ No more available spots! ${this.totalCarsParked} cars parked, ${this.waitingCars.length - this.currentCarIndex} cars couldn't park.`;
                message.className = 'result-message error show';
                break;
            }
            
            await this.sleep(Math.max(100, 300 - (this.animationSpeed * 20)));
        }
    }
    
    drawGrid() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                const x = j * this.cellSize;
                const y = i * this.cellSize;
                const cellType = this.grid[i][j];
                
                // Check if this cell is in the explored set
                const isExplored = this.explored.some(pos => pos.x === j && pos.y === i);
                
                // Check if this cell is in the path
                const isInPath = this.path.some(pos => pos.x === j && pos.y === i);
                
                // Skip drawing the car at entry point if we're animating
                const skipEntryCar = this.animatingCar && cellType === 2;
                
                // Determine cell color and styling based on type
                if (cellType === 2) {
                    // Entry point (your car)
                    this.ctx.fillStyle = '#4CAF50';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    this.ctx.strokeStyle = '#2E7D32';
                    this.ctx.lineWidth = 3;
                    this.ctx.strokeRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw your car (only if not animating)
                    if (!skipEntryCar) {
                        // Show the current car from the queue, or default car
                        const carToShow = (this.waitingCars.length > 0 && this.currentCarIndex < this.waitingCars.length) 
                            ? this.waitingCars[this.currentCarIndex] 
                            : '🚗';
                        
                        this.ctx.font = `${this.cellSize * 0.6}px Arial`;
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'middle';
                        this.ctx.fillText(carToShow, x + this.cellSize / 2, y + this.cellSize / 2);
                    }
                    
                } else if (this.targetSpot && this.targetSpot.x === j && this.targetSpot.y === i) {
                    // Target parking spot
                    this.ctx.fillStyle = '#f39c12';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    this.ctx.strokeStyle = '#d68910';
                    this.ctx.lineWidth = 3;
                    this.ctx.strokeRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw target marker
                    this.ctx.fillStyle = '#fff';
                    this.ctx.font = `bold ${this.cellSize * 0.5}px Arial`;
                    this.ctx.fillText('★', x + this.cellSize / 2, y + this.cellSize / 2);
                    
                } else if (isInPath && cellType !== 3 && cellType !== 4) {
                    // Path on parking spot
                    this.ctx.fillStyle = '#3498db';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    this.ctx.strokeStyle = '#2980b9';
                    this.ctx.lineWidth = 2;
                    this.ctx.strokeRect(x, y, this.cellSize, this.cellSize);
                    
                } else if (cellType === 3) {
                    // Horizontal driving lane
                    this.ctx.fillStyle = '#34495e';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw road markings (horizontal dashed lines)
                    this.ctx.strokeStyle = '#f1c40f';
                    this.ctx.lineWidth = 2;
                    this.ctx.setLineDash([8, 8]);
                    this.ctx.beginPath();
                    this.ctx.moveTo(x, y + this.cellSize / 2);
                    this.ctx.lineTo(x + this.cellSize, y + this.cellSize / 2);
                    this.ctx.stroke();
                    this.ctx.setLineDash([]);
                    
                    // Add highlight if in path
                    if (isInPath) {
                        this.ctx.strokeStyle = '#3498db';
                        this.ctx.lineWidth = 3;
                        this.ctx.strokeRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4);
                    }
                    
                } else if (cellType === 4) {
                    // Vertical driving lane
                    this.ctx.fillStyle = '#34495e';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw road markings (vertical dashed lines)
                    this.ctx.strokeStyle = '#f1c40f';
                    this.ctx.lineWidth = 2;
                    this.ctx.setLineDash([5, 5]);
                    this.ctx.beginPath();
                    this.ctx.moveTo(x + this.cellSize / 2, y);
                    this.ctx.lineTo(x + this.cellSize / 2, y + this.cellSize);
                    this.ctx.stroke();
                    this.ctx.setLineDash([]);
                    
                    // Add highlight if in path
                    if (isInPath) {
                        this.ctx.strokeStyle = '#3498db';
                        this.ctx.lineWidth = 3;
                        this.ctx.strokeRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4);
                    }
                    
                } else if (cellType === 1) {
                    // Occupied parking spot
                    this.ctx.fillStyle = '#ecf0f1';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw parking spot lines
                    this.ctx.strokeStyle = '#bdc3c7';
                    this.ctx.lineWidth = 2;
                    this.ctx.strokeRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4);
                    
                    // Draw the car emoji
                    const carKey = `${j},${i}`;
                    const carEmoji = this.occupiedCars[carKey] || '🚗';
                    this.ctx.font = `${this.cellSize * 0.6}px Arial`;
                    this.ctx.textAlign = 'center';
                    this.ctx.textBaseline = 'middle';
                    this.ctx.fillText(carEmoji, x + this.cellSize / 2, y + this.cellSize / 2);
                    
                } else if (cellType === 0) {
                    // Free parking spot
                    this.ctx.fillStyle = isExplored ? '#e8f4f8' : '#fff';
                    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);
                    
                    // Draw parking spot lines
                    this.ctx.strokeStyle = '#27ae60';
                    this.ctx.lineWidth = 2;
                    this.ctx.strokeRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4);
                    
                    // Draw "P" for parking
                    this.ctx.fillStyle = '#27ae60';
                    this.ctx.font = `bold ${this.cellSize * 0.4}px Arial`;
                    this.ctx.textAlign = 'center';
                    this.ctx.textBaseline = 'middle';
                    this.ctx.fillText('P', x + this.cellSize / 2, y + this.cellSize / 2);
                    
                    // Add exploration highlight
                    if (isExplored) {
                        this.ctx.strokeStyle = '#3498db';
                        this.ctx.lineWidth = 1;
                        this.ctx.strokeRect(x + 4, y + 4, this.cellSize - 8, this.cellSize - 8);
                    }
                }
            }
        }
        
        // Draw the animating car on top if it exists
        if (this.animatingCar && this.carPosition) {
            const carX = this.carPosition.x * this.cellSize + this.cellSize / 2;
            const carY = this.carPosition.y * this.cellSize + this.cellSize / 2;
            
            // Draw a larger, more visible shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            this.ctx.beginPath();
            this.ctx.ellipse(carX, carY + this.cellSize * 0.35, this.cellSize * 0.4, this.cellSize * 0.2, 0, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Draw a highlight circle behind the car for better visibility
            this.ctx.fillStyle = 'rgba(255, 215, 0, 0.4)';
            this.ctx.beginPath();
            this.ctx.arc(carX, carY, this.cellSize * 0.55, 0, 2 * Math.PI);
            this.ctx.fill();
            
            // Draw a border for the highlight
            this.ctx.strokeStyle = 'rgba(255, 215, 0, 0.8)';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.arc(carX, carY, this.cellSize * 0.55, 0, 2 * Math.PI);
            this.ctx.stroke();
            
            // Draw the car with increased size
            this.ctx.font = `${this.cellSize * 0.85}px Arial`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            
            // Add a white outline to the emoji for better visibility
            this.ctx.strokeStyle = 'white';
            this.ctx.lineWidth = 8;
            this.ctx.strokeText(this.animatingCar, carX, carY);
            
            // Draw the actual car emoji
            this.ctx.fillText(this.animatingCar, carX, carY);
        }
    }
    
    async animateCarMovement(path, carEmoji) {
        if (path.length === 0) return;
        
        this.animatingCar = carEmoji;
        const baseDelay = 44 - (this.animationSpeed * 4);
        const startDelay = Math.max(100, 500 - (this.animationSpeed * 40));
        
        this.carPosition = path[0];
        this.drawGrid();
        await this.sleep(startDelay);
        
        for (let i = 0; i < path.length - 1; i++) {
            const start = path[i];
            const end = path[i + 1];
            const steps = 25;
            
            for (let step = 0; step <= steps; step++) {
                const t = step / steps;
                const easedT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
                
                this.carPosition = {
                    x: start.x + (end.x - start.x) * easedT,
                    y: start.y + (end.y - start.y) * easedT
                };
                
                this.drawGrid();
                await this.sleep(baseDelay);
            }
        }
        
        this.carPosition = path[path.length - 1];
        this.drawGrid();
        await this.sleep(Math.max(200, 400 - (this.animationSpeed * 20)));
        
        this.animatingCar = null;
        this.carPosition = null;
    }
    
    async findParkingSpot() {
        const algorithm = document.getElementById('algorithm').value;
        const startTime = performance.now();
        
        const result = algorithm === 'bfs' ? this.bfs() : this.astar();
        
        const executionTime = (performance.now() - startTime).toFixed(2);
        
        document.getElementById('algorithmUsed').textContent = algorithm === 'bfs' ? 'BFS' : 'A*';
        document.getElementById('executionTime').textContent = executionTime + ' ms';
        
        if (result.found) {
            this.path = result.path;
            this.targetSpot = result.target;
            this.explored = result.explored;
            
            document.getElementById('pathLength').textContent = result.path.length;
            document.getElementById('nodesExplored').textContent = result.explored.length;
            
            const message = document.getElementById('resultMessage');
            message.textContent = `✓ Parking spot found! Distance: ${result.path.length} steps`;
            message.className = 'result-message success show';
            
            await this.animateSearch(result.explored, result.path);
        } else {
            document.getElementById('pathLength').textContent = 'N/A';
            document.getElementById('nodesExplored').textContent = result.explored.length;
            
            const message = document.getElementById('resultMessage');
            message.textContent = '✗ No available parking spot found!';
            message.className = 'result-message error show';
        }
    }
    
    async animateSearch(explored, path) {
        const exploreDelay = Math.max(2, 20 - (this.animationSpeed * 2));
        const pathDelay = Math.max(100, 300 - (this.animationSpeed * 20));
        
        for (let i = 0; i < explored.length; i += 2) {
            this.explored = explored.slice(0, i + 1);
            this.drawGrid();
            await this.sleep(exploreDelay);
        }
        this.explored = explored;
        
        this.path = path;
        this.drawGrid();
        await this.sleep(pathDelay);
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    bfs() {
        const start = this.entryPoint;
        const queue = [{ pos: start, path: [start] }];
        const visited = new Set([`${start.x},${start.y}`]);
        const explored = [];
        const directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
        
        while (queue.length > 0) {
            const { pos, path } = queue.shift();
            explored.push(pos);
            
            if (this.grid[pos.y][pos.x] === 0) {
                return { found: true, path, target: pos, explored };
            }
            
            for (const dir of directions) {
                const newX = pos.x + dir.x;
                const newY = pos.y + dir.y;
                const key = `${newX},${newY}`;
                
                if (this.isValidMove(newX, newY) && !visited.has(key)) {
                    visited.add(key);
                    queue.push({ pos: { x: newX, y: newY }, path: [...path, { x: newX, y: newY }] });
                }
            }
        }
        
        return { found: false, explored };
    }
    
    astar() {
        const start = this.entryPoint;
        const openSet = [{ pos: start, path: [start], g: 0, f: 0 }];
        const closedSet = new Set();
        const explored = [];
        const directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
        
        let nearestFree = null;
        let minDist = Infinity;
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === 0) {
                    const dist = this.manhattanDistance(start.x, start.y, j, i);
                    if (dist < minDist) {
                        minDist = dist;
                        nearestFree = { x: j, y: i };
                    }
                }
            }
        }
        
        if (!nearestFree) return { found: false, explored };
        
        while (openSet.length > 0) {
            openSet.sort((a, b) => a.f - b.f);
            const current = openSet.shift();
            const pos = current.pos;
            const key = `${pos.x},${pos.y}`;
            
            if (closedSet.has(key)) continue;
            
            closedSet.add(key);
            explored.push(pos);
            
            if (this.grid[pos.y][pos.x] === 0) {
                return { found: true, path: current.path, target: pos, explored };
            }
            
            for (const dir of directions) {
                const newX = pos.x + dir.x;
                const newY = pos.y + dir.y;
                const neighborKey = `${newX},${newY}`;
                
                if (this.isValidMove(newX, newY) && !closedSet.has(neighborKey)) {
                    const g = current.g + 1;
                    const h = this.manhattanDistance(newX, newY, nearestFree.x, nearestFree.y);
                    
                    openSet.push({
                        pos: { x: newX, y: newY },
                        path: [...current.path, { x: newX, y: newY }],
                        g,
                        f: g + h
                    });
                }
            }
        }
        
        return { found: false, explored };
    }
    
    manhattanDistance(x1, y1, x2, y2) {
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    }
    
    isValidMove(x, y) {
        return x >= 0 && x < this.gridSize && y >= 0 && y < this.gridSize && this.grid[y][x] !== 1;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ParkingAssistant();
});
