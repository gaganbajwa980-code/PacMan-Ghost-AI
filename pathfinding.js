/**
 * ============================================================
 *  PATHFINDING MODULE — A* Search & BFS
 *  DSA Concepts: Min-Heap Priority Queue, FIFO Queue,
 *  Graph (implicit adjacency from 2D grid), Hashing
 * ============================================================
 */

// ────────────────────────────────────────────────────────────
//  MIN-HEAP  (Priority Queue for A*)
//  Array-based binary heap — O(log n) insert & extract-min
// ────────────────────────────────────────────────────────────
class MinHeap {
    constructor() {
        this.heap = [];
    }

    /** Returns number of elements */
    get size() { return this.heap.length; }

    /** Swap two elements by index */
    _swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    /** Bubble-up: restore heap property after insert */
    _bubbleUp(i) {
        while (i > 0) {
            const parent = (i - 1) >> 1;              // integer division by 2
            if (this.heap[parent].f <= this.heap[i].f) break;
            this._swap(parent, i);
            i = parent;
        }
    }

    /** Sink-down: restore heap property after extract */
    _sinkDown(i) {
        const n = this.heap.length;
        while (true) {
            let smallest = i;
            const left  = 2 * i + 1;
            const right = 2 * i + 2;
            if (left  < n && this.heap[left].f  < this.heap[smallest].f) smallest = left;
            if (right < n && this.heap[right].f < this.heap[smallest].f) smallest = right;
            if (smallest === i) break;
            this._swap(i, smallest);
            i = smallest;
        }
    }

    /** Insert node with priority f — O(log n) */
    push(node) {
        this.heap.push(node);
        this._bubbleUp(this.heap.length - 1);
    }

    /** Extract node with minimum f — O(log n) */
    pop() {
        if (this.heap.length === 0) return null;
        const min = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._sinkDown(0);
        }
        return min;
    }
}


// ────────────────────────────────────────────────────────────
//  HEURISTIC — Manhattan Distance  |x1−x2| + |y1−y2|
//  Admissible & consistent for 4-directional grid movement
// ────────────────────────────────────────────────────────────
function manhattan(r1, c1, r2, c2) {
    return Math.abs(r1 - r2) + Math.abs(c1 - c2);
}


// ────────────────────────────────────────────────────────────
//  GRID HELPERS — neighbours on a 2D maze
//  The grid is an implicit graph: each walkable cell connects
//  to its 4 cardinal walkable neighbours (adjacency list).
// ────────────────────────────────────────────────────────────
const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];   // Up, Down, Left, Right

function isWalkable(grid, r, c, allowDoor = true) {
    return r >= 0 && r < grid.length &&
           c >= 0 && c < grid[0].length &&
           grid[r][c] !== 1 &&                       // 1 = wall
           (allowDoor || grid[r][c] !== 4);          // 4 = ghost house door
}

function getNeighbours(grid, r, c) {
    const result = [];
    for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc;
        if (isWalkable(grid, nr, nc)) result.push([nr, nc]);
    }
    return result;
}

/** Encode (row, col) → unique integer key for O(1) hash lookups */
function key(r, c) {
    return r * 1000 + c;      // works for grids up to 999 cols
}


// ────────────────────────────────────────────────────────────
//  A* SEARCH
//  Uses Min-Heap PQ ordered by f = g + h (Manhattan).
//  Returns { path: [[r,c]...], visited: Set<key>, nodesExplored }
// ────────────────────────────────────────────────────────────
function astar(grid, startR, startC, goalR, goalC) {
    const open  = new MinHeap();
    const gCost = new Map();          // key → best g so far
    const cameFrom = new Map();       // key → parent key
    const visited = new Set();

    const sk = key(startR, startC);
    gCost.set(sk, 0);
    open.push({
        r: startR, c: startC,
        g: 0,
        f: manhattan(startR, startC, goalR, goalC)
    });

    let nodesExplored = 0;

    while (open.size > 0) {
        const cur = open.pop();
        const ck = key(cur.r, cur.c);

        if (visited.has(ck)) continue;
        visited.add(ck);
        nodesExplored++;

        // Goal reached — reconstruct path
        if (cur.r === goalR && cur.c === goalC) {
            return {
                path: _reconstructPath(cameFrom, sk, ck, startR, startC),
                visited,
                nodesExplored
            };
        }

        for (const [nr, nc] of getNeighbours(grid, cur.r, cur.c)) {
            const nk = key(nr, nc);
            if (visited.has(nk)) continue;

            const tentG = cur.g + 1;
            if (!gCost.has(nk) || tentG < gCost.get(nk)) {
                gCost.set(nk, tentG);
                cameFrom.set(nk, ck);
                open.push({
                    r: nr, c: nc,
                    g: tentG,
                    f: tentG + manhattan(nr, nc, goalR, goalC)
                });
            }
        }
    }

    // No path found
    return { path: [], visited, nodesExplored };
}


// ────────────────────────────────────────────────────────────
//  BFS — Breadth-First Search  (Queue / FIFO)
//  Optimal for uniform-cost (unweighted) grids.
//  Returns { path, visited, nodesExplored }
// ────────────────────────────────────────────────────────────
function bfs(grid, startR, startC, goalR, goalC) {
    const queue = [];                // simple array queue (shift is O(n) but grid is small)
    const cameFrom = new Map();
    const visited = new Set();

    const sk = key(startR, startC);
    queue.push([startR, startC]);
    visited.add(sk);

    let nodesExplored = 0;

    while (queue.length > 0) {
        const [cr, cc] = queue.shift();
        const ck = key(cr, cc);
        nodesExplored++;

        if (cr === goalR && cc === goalC) {
            return {
                path: _reconstructPath(cameFrom, sk, ck, startR, startC),
                visited,
                nodesExplored
            };
        }

        for (const [nr, nc] of getNeighbours(grid, cr, cc)) {
            const nk = key(nr, nc);
            if (visited.has(nk)) continue;
            visited.add(nk);
            cameFrom.set(nk, ck);
            queue.push([nr, nc]);
        }
    }

    return { path: [], visited, nodesExplored };
}


// ────────────────────────────────────────────────────────────
//  PATH RECONSTRUCTION — back-trace parent pointers
// ────────────────────────────────────────────────────────────
function _reconstructPath(cameFrom, startKey, goalKey, startR, startC) {
    const path = [];
    let cur = goalKey;
    while (cur !== startKey) {
        const r = Math.floor(cur / 1000);
        const c = cur % 1000;
        path.push([r, c]);
        cur = cameFrom.get(cur);
        if (cur === undefined) return [];   // safety
    }
    path.push([startR, startC]);
    path.reverse();
    return path;
}
