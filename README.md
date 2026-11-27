# 🕹️ PAC-MAN — Ghost AI Pathfinding

A fully playable Pac-Man game demonstrating **A\* Search** and **BFS (Breadth-First Search)** pathfinding algorithms on a 2D maze grid.

## 🎮 How to Play

1. Open `index.html` in any modern browser
2. Click **START GAME**
3. Use **Arrow Keys** or **WASD** to move Pac-Man
4. Eat all dots to advance to the next level
5. Grab **power pellets** (pulsing dots) to eat the ghosts!

## 🧠 DSA Concepts Used

| Concept | Implementation | Where |
|---------|---------------|-------|
| **A\* Search** | Min-Heap Priority Queue with f(n) = g(n) + h(n) | `pathfinding.js` — Blinky & Pinky |
| **BFS** | FIFO Queue for shortest unweighted path | `pathfinding.js` — Inky & Clyde |
| **Min-Heap** | Array-based binary heap with O(log n) insert/extract | `pathfinding.js` → `MinHeap` class |
| **Graph** | 2D grid as implicit adjacency list | `pathfinding.js` → `getNeighbours()` |
| **Heuristic** | Manhattan distance (admissible & consistent) | `pathfinding.js` → `manhattan()` |
| **Hash Map / Set** | O(1) visited node lookup via encoded keys | `pathfinding.js` → `key()` function |

## 👻 Ghost AI Strategies

| Ghost | Color | Algorithm | Strategy |
|-------|-------|-----------|----------|
| **Blinky** | 🔴 Red | A\* Search | **Direct Chase** — targets Pac-Man's exact position |
| **Pinky** | 🩷 Pink | A\* Search | **Ambush** — targets 4 tiles ahead of Pac-Man |
| **Inky** | 🩵 Cyan | BFS | **Flank** — uses Blinky's position to calculate a flanking vector |
| **Clyde** | 🟠 Orange | BFS | **Random/Shy** — chases when far, retreats when close |

## 📁 Project Structure

```
pacman-ghost-ai/
├── index.html        # Main page with game canvas and UI
├── style.css         # Neon-themed responsive styling
├── pathfinding.js    # A* Search, BFS, MinHeap, Graph utilities
├── game.js           # Game engine, Ghost AI, rendering loop
└── README.md         # This file
```

## ✨ Features

- **Algorithm Visualizer** — toggle ghost paths and visited nodes to see how A\* and BFS explore the maze
- **Real-time stats** — nodes explored and path length for each ghost
- **Progressive difficulty** — ghosts get faster each level
- **Power pellets** — frightened mode with ghost eating mechanics
- **Scatter/Chase modes** — ghosts alternate between corner patrol and pursuit
- **Mobile support** — responsive design with touch D-pad controls
- **60fps rendering** — off-screen canvas for static maze, `requestAnimationFrame` loop

## 🚀 Performance Optimizations

1. **Off-screen canvas** — static walls rendered once, blitted each frame
2. **Encoded keys** — `r * 1000 + c` for O(1) Set/Map lookups instead of string concatenation
3. **Lazy pathfinding** — ghosts recompute paths only on movement tick, not every frame
4. **Implicit graph** — no adjacency list allocation; neighbours computed on-the-fly from grid
