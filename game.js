/**
 * ============================================================
 *  PAC-MAN — Game Engine  v3
 *  Difficulty levels, multiple mazes, fruit bonuses, progression
 * ============================================================
 */

// ═══════════════════════════════════════════════════════════
//  3 MAZE LAYOUTS — cycle every 3 levels
//  0=dot, 1=wall, 2=empty, 3=power pellet, 4=ghost door
// ═══════════════════════════════════════════════════════════
const MAZES = [
    // ---- MAZE 1: Classic ----
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,3,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,3,1],
        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
        [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,2,1,1,1,4,4,1,1,1,2,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,2,2,2,1,2,2,2,2,2,2,1,2,2,2,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,2,1,2,2,2,2,2,2,1,2,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1],
        [1,1,1,1,1,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,3,0,0,1,1,0,0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,1,1,0,0,3,1],
        [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
        [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
        [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
    // ---- MAZE 2: Open Arena ----
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,1,0,1,1,0,1,1,1,1,0,1,0,1,1,1,0,1],
        [1,3,1,1,1,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,1,1,1,3,1],
        [1,0,0,0,0,0,1,0,1,0,1,1,0,1,1,0,1,1,0,1,0,1,0,0,0,0,0,1],
        [1,0,1,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1,0,1],
        [1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1],
        [1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1],
        [1,1,1,0,0,0,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,0,0,0,1,1,1],
        [1,1,1,0,1,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,1,0,1,1,1],
        [1,1,1,0,1,1,0,1,1,2,1,1,1,4,4,1,1,1,2,1,1,0,1,1,0,1,1,1],
        [1,0,0,0,0,0,0,2,2,2,1,2,2,2,2,2,2,1,2,2,2,0,0,0,0,0,0,1],
        [1,1,1,0,1,1,0,1,1,2,1,2,2,2,2,2,2,1,2,1,1,0,1,1,0,1,1,1],
        [1,1,1,0,1,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,1,0,1,1,1],
        [1,1,1,0,0,0,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,0,0,0,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,1,0,0,0,0,1,1,0,0,0,0,1,0,0,0,0,0,1,0,1],
        [1,3,1,0,1,1,0,0,0,0,1,1,0,2,2,0,1,1,0,0,0,0,1,1,0,1,3,1],
        [1,0,0,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,0,0,1],
        [1,0,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,0,1],
        [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,0,1,1,0,1,0,1,1,1,1,1,1,0,1,0,1,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
    // ---- MAZE 3: Tight Corridors ----
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,1,0,0,0,0,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,0,1,1,1,0,0,0,0,1,1,1,0,1,0,1,1,1,1,0,1],
        [1,3,1,0,0,1,0,0,0,1,0,0,0,1,1,0,0,0,1,0,0,0,1,0,0,1,3,1],
        [1,0,1,0,0,1,0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,0,0,1,0,1],
        [1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1],
        [1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,0,1,0,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1,0,1,1],
        [1,1,0,1,0,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,0,1,0,1,1],
        [1,1,0,1,0,0,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,0,0,1,0,1,1],
        [1,1,0,1,0,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,0,1,0,1,1],
        [1,1,0,0,0,1,0,1,1,2,1,1,1,4,4,1,1,1,2,1,1,0,1,0,0,0,1,1],
        [1,0,0,0,0,0,0,2,2,2,1,2,2,2,2,2,2,1,2,2,2,0,0,0,0,0,0,1],
        [1,1,0,0,0,1,0,1,1,2,1,2,2,2,2,2,2,1,2,1,1,0,1,0,0,0,1,1],
        [1,1,0,1,0,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,0,1,0,1,1],
        [1,1,0,1,0,0,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,0,0,1,0,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,0,1,1,1,1,1,0,1,0,1,1,0,1,0,1,1,1,1,1,0,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,1,0,1,1,0,1,0,0,0,0,0,0,0,0,0,0,1],
        [1,3,1,0,1,1,0,1,0,1,0,0,0,2,2,0,0,0,1,0,1,0,1,1,0,1,3,1],
        [1,0,1,0,1,1,0,1,0,1,1,1,0,1,1,0,1,1,1,0,1,0,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,1,0,0,0,0,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,1,1,0,1,0,1,1,0,1,0,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,0,1,1,1,0,1,1,0,1,1,1,1,1,1,0,1,1,0,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
];

const ROWS = MAZES[0].length;
const COLS = MAZES[0][0].length;
const TILE = 20;

// ═══════════════════════════════════════════════════════════
//  FRUIT DEFINITIONS — appear at center after eating % of dots
// ═══════════════════════════════════════════════════════════
const FRUITS = [
    { emoji: '🍒', name: 'Cherry',     points: 100,  threshold: 0.3 },
    { emoji: '🍓', name: 'Strawberry', points: 300,  threshold: 0.5 },
    { emoji: '🍊', name: 'Orange',     points: 500,  threshold: 0.7 },
    { emoji: '🍎', name: 'Apple',      points: 700,  threshold: 0.85 },
    { emoji: '🔑', name: 'Key',        points: 1000, threshold: 0.95 },
];

// ═══════════════════════════════════════════════════════════
//  DIFFICULTY PRESETS
// ═══════════════════════════════════════════════════════════
const DIFFICULTY = {
    easy: {
        label: 'EASY', cssClass: 'diff-easy',
        lives: 5,
        pacSpeed: 3,              // lower = faster
        ghostSpeed: 8,            // higher = slower
        frightDuration: 500,      // frames
        ghostReleaseMult: 1.6,    // multiplier on release delay
        speedIncPerLevel: 0.05,
        frightDecPerLevel: 15,
        wallColor1: '#0d6639',
        wallColor2: '#20aa60',
        wallGlow:   '#14a050',
    },
    medium: {
        label: 'MEDIUM', cssClass: 'diff-medium',
        lives: 3,
        pacSpeed: 4,
        ghostSpeed: 6,
        frightDuration: 400,
        ghostReleaseMult: 1.0,
        speedIncPerLevel: 0.1,
        frightDecPerLevel: 25,
        wallColor1: '#1919a6',
        wallColor2: '#4040ff',
        wallGlow:   '#2121de',
    },
    hard: {
        label: 'HARD', cssClass: 'diff-hard',
        lives: 2,
        pacSpeed: 4,
        ghostSpeed: 5,
        frightDuration: 240,
        ghostReleaseMult: 0.5,
        speedIncPerLevel: 0.12,
        frightDecPerLevel: 30,
        wallColor1: '#8b1a1a',
        wallColor2: '#e03030',
        wallGlow:   '#c02020',
    },
};

// ═══════════════════════════════════════════════════════════
//  CANVAS
// ═══════════════════════════════════════════════════════════
const canvas  = document.getElementById('gameCanvas');
const ctx     = canvas.getContext('2d');
canvas.width  = COLS * TILE;
canvas.height = ROWS * TILE;

const mazeCanvas  = document.createElement('canvas');
mazeCanvas.width  = canvas.width;
mazeCanvas.height = canvas.height;
const mazeCtx     = mazeCanvas.getContext('2d');

// ═══════════════════════════════════════════════════════════
//  SCREEN NAV
// ═══════════════════════════════════════════════════════════
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ═══════════════════════════════════════════════════════════
//  GAME STATE
// ═══════════════════════════════════════════════════════════
let maze = [];
let currentMazeIndex = 0;
let score = 0;
let highScore = parseInt(localStorage.getItem('pacman-hi') || '0');
let lives = 3;
let level = 1;
let totalDots = 0;
let dotsEaten = 0;
let gameRunning = false;
let gamePaused  = false;
let frightTimer = 0;
let ghostSpeedMultiplier = 1;
let ghostEatCombo = 0;
let totalGhostsEaten = 0;
let selectedDifficulty = 'medium';
let diffConfig = DIFFICULTY.medium;
let frameCount = 0;
let activeCountdownId = null;
let activeTimeoutId = null;

// Fruit state
let activeFruit = null;    // { r, c, fruitIndex, timer }
let collectedFruits = [];  // indices of collected fruits this level
let fruitSpawned = [];     // which thresholds already triggered

document.getElementById('menu-highscore').textContent = highScore;

// Pac-Man
const pacman = {
    r: 20, c: 13,
    dir:     { dr: 0, dc: 0 },
    nextDir: { dr: 0, dc: 0 },
    mouthAngle: 0.25, mouthDir: 1, animSpeed: 0.04,
    moveTimer: 0, moveDelay: 4, moving: false,
};

// ═══════════════════════════════════════════════════════════
//  GHOST
// ═══════════════════════════════════════════════════════════
class Ghost {
    constructor(name, color, startR, startC, algo, strategy, releaseDelay) {
        this.name = name; this.color = color;
        this.homeR = startR; this.homeC = startC;
        this.r = startR; this.c = startC;
        this.algo = algo; this.strategy = strategy;
        this.baseReleaseDelay = releaseDelay;
        this.releaseDelay = releaseDelay;
        this.releaseTimer = 0; this.inHouse = true;
        this.frightened = false; this.eaten = false;
        this.path = []; this.visited = new Set();
        this.nodesExplored = 0; this.pathLen = 0;
        this.moveTimer = 0; this.moveDelay = 6;
        this.scatterTarget = null; this.mode = 'scatter'; this.modeTimer = 0;
    }

    getTarget() {
        if (this.eaten) return { r: 13, c: 13 };
        if (this.frightened) {
            let rr, rc, att = 0;
            do { rr = Math.floor(Math.random() * ROWS); rc = Math.floor(Math.random() * COLS); att++; }
            while (maze[rr][rc] === 1 && att < 50);
            return { r: rr, c: rc };
        }
        if (this.mode === 'scatter') return this.scatterTarget || { r: 1, c: 1 };
        switch (this.strategy) {
            case 'chase': return { r: pacman.r, c: pacman.c };
            case 'ambush': {
                let tr = pacman.r + pacman.dir.dr * 4, tc = pacman.c + pacman.dir.dc * 4;
                tr = Math.max(0, Math.min(ROWS - 1, tr)); tc = Math.max(0, Math.min(COLS - 1, tc));
                if (maze[tr][tc] === 1) return { r: pacman.r, c: pacman.c };
                return { r: tr, c: tc };
            }
            case 'flank': {
                const b = ghosts[0];
                const pr = pacman.r + pacman.dir.dr * 2, pc = pacman.c + pacman.dir.dc * 2;
                let tr = pr + (pr - b.r), tc = pc + (pc - b.c);
                tr = Math.max(0, Math.min(ROWS - 1, tr)); tc = Math.max(0, Math.min(COLS - 1, tc));
                if (maze[tr] && maze[tr][tc] !== 1) return { r: tr, c: tc };
                return { r: pacman.r, c: pacman.c };
            }
            case 'random': {
                const d = manhattan(this.r, this.c, pacman.r, pacman.c);
                if (d > 8) return { r: pacman.r, c: pacman.c };
                return this.scatterTarget || { r: ROWS - 2, c: 1 };
            }
            default: return { r: pacman.r, c: pacman.c };
        }
    }

    computePath() {
        const t = this.getTarget();
        const res = this.algo === 'astar' ? astar(maze, this.r, this.c, t.r, t.c) : bfs(maze, this.r, this.c, t.r, t.c);
        this.path = res.path; this.visited = res.visited;
        this.nodesExplored = res.nodesExplored; this.pathLen = res.path.length;
    }

    move() {
        if (this.inHouse) {
            this.releaseTimer++;
            if (this.releaseTimer >= this.releaseDelay) { this.inHouse = false; this.r = 11; this.c = 13; }
            return;
        }
        this.moveTimer++;
        let delay = this.moveDelay;
        if (this.frightened) delay = 10;
        if (this.eaten) {
            delay = 2;
        } else {
            delay = Math.max(3, Math.round(delay / ghostSpeedMultiplier));
        }
        if (this.moveTimer < delay) return;
        this.moveTimer = 0;
        this.computePath();
        if (this.path.length > 1) { this.r = this.path[1][0]; this.c = this.path[1][1]; }
        if (this.eaten && this.r === 13 && this.c === 13) { this.eaten = false; this.frightened = false; }
    }

    reset() {
        this.r = this.homeR; this.c = this.homeC; this.inHouse = true;
        this.releaseTimer = 0; this.frightened = false; this.eaten = false;
        this.path = []; this.visited = new Set();
        this.moveTimer = 0; this.mode = 'scatter'; this.modeTimer = 0;
    }
}

let ghosts = [];

function createGhosts() {
    const rm = diffConfig.ghostReleaseMult;
    ghosts = [
        new Ghost('Blinky', '#FF0000', 11, 13, 'astar', 'chase',   0),
        new Ghost('Pinky',  '#FFB8FF', 13, 13, 'astar', 'ambush',  Math.round(90  * rm)),
        new Ghost('Inky',   '#00FFFF', 14, 12, 'bfs',   'flank',   Math.round(200 * rm)),
        new Ghost('Clyde',  '#FFB852', 14, 15, 'bfs',   'random',  Math.round(320 * rm)),
    ];
    ghosts[0].scatterTarget = { r: 1,  c: COLS - 2 };
    ghosts[1].scatterTarget = { r: 1,  c: 1 };
    ghosts[2].scatterTarget = { r: ROWS - 2, c: COLS - 2 };
    ghosts[3].scatterTarget = { r: ROWS - 2, c: 1 };

    // Apply difficulty ghost speed
    for (const g of ghosts) g.moveDelay = diffConfig.ghostSpeed;
}

// ═══════════════════════════════════════════════════════════
//  MAZE
// ═══════════════════════════════════════════════════════════
function initMaze() {
    const template = MAZES[currentMazeIndex];
    maze = template.map(row => [...row]);
    totalDots = 0; dotsEaten = 0;
    for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
            if (maze[r][c] === 0 || maze[r][c] === 3) totalDots++;
    activeFruit = null;
    fruitSpawned = [];
    collectedFruits = [];
    renderStaticMaze();
}

function renderStaticMaze() {
    mazeCtx.clearRect(0, 0, mazeCanvas.width, mazeCanvas.height);
    mazeCtx.fillStyle = '#000';
    mazeCtx.fillRect(0, 0, mazeCanvas.width, mazeCanvas.height);

    const template = MAZES[currentMazeIndex];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (template[r][c] === 1) {
                const x = c * TILE, y = r * TILE, pad = 1;
                mazeCtx.fillStyle = diffConfig.wallColor1;
                mazeCtx.fillRect(x + pad, y + pad, TILE - pad * 2, TILE - pad * 2);
                mazeCtx.strokeStyle = diffConfig.wallColor2;
                mazeCtx.lineWidth = 1.5;
                mazeCtx.strokeRect(x + pad + 1, y + pad + 1, TILE - pad * 2 - 2, TILE - pad * 2 - 2);
                mazeCtx.shadowColor = diffConfig.wallGlow;
                mazeCtx.shadowBlur = 6;
                mazeCtx.strokeRect(x + pad + 1, y + pad + 1, TILE - pad * 2 - 2, TILE - pad * 2 - 2);
                mazeCtx.shadowBlur = 0;
            }
        }
    }
}

// ═══════════════════════════════════════════════════════════
//  SCORE POPUP
// ═══════════════════════════════════════════════════════════
function spawnScorePopup(r, c, points, text) {
    const container = document.getElementById('game-container');
    const el = document.createElement('div');
    el.className = 'score-popup';
    el.textContent = text || `+${points}`;
    el.style.left = `${c * TILE}px`;
    el.style.top  = `${r * TILE}px`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

// ═══════════════════════════════════════════════════════════
//  RENDER
// ═══════════════════════════════════════════════════════════
function render() {
    ctx.drawImage(mazeCanvas, 0, 0);

    const showPaths   = document.getElementById('toggle-paths')?.checked;
    const showVisited = document.getElementById('toggle-visited')?.checked;

    for (const ghost of ghosts) {
        if (ghost.inHouse) continue;
        if (showVisited && ghost.visited.size > 0) {
            ctx.fillStyle = ghost.color + '12';
            for (const k of ghost.visited) {
                ctx.fillRect((k % 1000) * TILE + 3, Math.floor(k / 1000) * TILE + 3, TILE - 6, TILE - 6);
            }
        }
        if (showPaths && ghost.path.length > 1) {
            ctx.beginPath();
            ctx.strokeStyle = ghost.color + '70';
            ctx.lineWidth = 2;
            ctx.setLineDash([3, 3]);
            ctx.moveTo(ghost.path[0][1] * TILE + TILE / 2, ghost.path[0][0] * TILE + TILE / 2);
            for (let i = 1; i < ghost.path.length; i++)
                ctx.lineTo(ghost.path[i][1] * TILE + TILE / 2, ghost.path[i][0] * TILE + TILE / 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    // Dots & pellets
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const x = c * TILE + TILE / 2, y = r * TILE + TILE / 2;
            if (maze[r][c] === 0) {
                ctx.fillStyle = '#ffcc66';
                ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
            } else if (maze[r][c] === 3) {
                const pulse = 3.5 + Math.sin(performance.now() / 200) * 1.5;
                ctx.fillStyle = '#ffcc66'; ctx.shadowColor = '#ffcc66'; ctx.shadowBlur = 10;
                ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.fill();
                ctx.shadowBlur = 0;
            }
        }
    }

    // Ghost door
    const template = MAZES[currentMazeIndex];
    for (let c = 13; c <= 14; c++) {
        if (template[12][c] === 4) {
            ctx.fillStyle = '#FFB8FF';
            ctx.fillRect(c * TILE + 2, 12 * TILE + TILE / 2 - 1, TILE - 4, 3);
        }
    }

    // Fruit
    if (activeFruit) {
        const f = FRUITS[activeFruit.fruitIndex];
        ctx.font = `${TILE - 4}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Pulsing glow
        const fp = 1 + Math.sin(performance.now() / 300) * 0.15;
        ctx.save();
        ctx.translate(activeFruit.c * TILE + TILE / 2, activeFruit.r * TILE + TILE / 2);
        ctx.scale(fp, fp);
        ctx.fillText(f.emoji, 0, 0);
        ctx.restore();
    }

    for (const ghost of ghosts) drawGhost(ghost);
    drawPacman();
    updateHUD();
}

function drawPacman() {
    const cx = pacman.c * TILE + TILE / 2, cy = pacman.r * TILE + TILE / 2;
    const radius = TILE / 2 - 1.5;
    let rotation = 0;
    if (pacman.dir.dc === 1) rotation = 0;
    else if (pacman.dir.dc === -1) rotation = Math.PI;
    else if (pacman.dir.dr === -1) rotation = -Math.PI / 2;
    else if (pacman.dir.dr === 1)  rotation = Math.PI / 2;

    if (pacman.moving) {
        pacman.mouthAngle += pacman.animSpeed * pacman.mouthDir;
        if (pacman.mouthAngle >= 0.3) pacman.mouthDir = -1;
        if (pacman.mouthAngle <= 0.02) pacman.mouthDir = 1;
    } else {
        pacman.mouthAngle = 0.08;
    }

    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rotation);
    ctx.shadowColor = '#ffe14d'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffe14d';
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, pacman.mouthAngle * Math.PI, -pacman.mouthAngle * Math.PI + Math.PI * 2);
    ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(2, -radius * 0.4, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

function drawGhost(ghost) {
    const cx = ghost.c * TILE + TILE / 2, cy = ghost.r * TILE + TILE / 2;
    const r = TILE / 2 - 1;
    let bodyColor = ghost.color;
    if (ghost.frightened && !ghost.eaten) {
        bodyColor = (frightTimer < 100 && Math.floor(frightTimer / 10) % 2 === 0) ? '#ffffff' : '#2121de';
    }
    if (ghost.eaten) { drawGhostEyes(cx, cy); return; }
    ctx.save();
    ctx.shadowColor = bodyColor; ctx.shadowBlur = 10;
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(cx, cy - 2, r, Math.PI, 0); ctx.lineTo(cx + r, cy + r - 1);
    const wave = Math.sin(performance.now() / 150) * 1.5;
    for (let i = 3; i >= -3; i--) ctx.lineTo(cx + (i / 3) * r, cy + r - 1 + ((i % 2 === 0) ? wave : -wave));
    ctx.lineTo(cx - r, cy - 2); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    if (!ghost.frightened) { drawGhostEyes(cx, cy); }
    else {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(cx - 3, cy - 3, 2.5, 0, Math.PI * 2); ctx.arc(cx + 3, cy - 3, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 5, cy + 3);
        for (let i = 0; i < 5; i++) ctx.lineTo(cx - 5 + i * 2.5, cy + 3 + (i % 2 === 0 ? 0 : -2));
        ctx.stroke();
    }
    ctx.restore();
}

function drawGhostEyes(cx, cy) {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(cx - 3.5, cy - 3, 3.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 3.5, cy - 3, 3.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    const dx = pacman.c - cx / TILE, dy = pacman.r - cy / TILE;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    ctx.fillStyle = '#2121de';
    ctx.beginPath();
    ctx.arc(cx - 3.5 + (dx / dist) * 1.5, cy - 3 + (dy / dist) * 1.5, 2, 0, Math.PI * 2);
    ctx.arc(cx + 3.5 + (dx / dist) * 1.5, cy - 3 + (dy / dist) * 1.5, 2, 0, Math.PI * 2);
    ctx.fill();
}

// ═══════════════════════════════════════════════════════════
//  HUD
// ═══════════════════════════════════════════════════════════
function updateHUD() {
    document.getElementById('score').textContent = score;
    document.getElementById('high-score').textContent = highScore;
    document.getElementById('level').textContent = level;
    document.getElementById('map-num').textContent = currentMazeIndex + 1;
    document.getElementById('lives').innerHTML = '🟡'.repeat(Math.max(0, lives));

    const diffEl = document.getElementById('hud-diff');
    diffEl.textContent = diffConfig.label;
    diffEl.className = 'hud-value ' + diffConfig.cssClass;

    // Progress bar
    const pct = totalDots > 0 ? (dotsEaten / totalDots * 100) : 0;
    document.getElementById('prog-bar-fill').style.width = pct + '%';
    document.getElementById('dots-counter').textContent = `${dotsEaten} / ${totalDots}`;

    // Collected fruits display
    const fruitsEl = document.getElementById('prog-fruits');
    fruitsEl.textContent = collectedFruits.map(i => FRUITS[i].emoji).join(' ');

    // Algo stats
    const names = ['blinky', 'pinky', 'inky', 'clyde'];
    for (let i = 0; i < ghosts.length; i++) {
        const el = document.getElementById(`stat-${names[i]}`);
        if (!el) continue;
        const g = ghosts[i];
        if (g.inHouse) el.textContent = '🏠 waiting';
        else if (g.eaten) el.textContent = '👀 return';
        else if (g.frightened) el.textContent = '😨 scared';
        else el.textContent = `${g.nodesExplored}n · ${g.pathLen}s`;
    }
}

// ═══════════════════════════════════════════════════════════
//  GAME LOGIC
// ═══════════════════════════════════════════════════════════
function resetPositions() {
    pacman.r = 20; pacman.c = 13;
    pacman.dir = { dr: 0, dc: 0 }; pacman.nextDir = { dr: 0, dc: 0 };
    pacman.moveTimer = 0; pacman.moving = false;
    pacman.moveDelay = diffConfig.pacSpeed;
    frightTimer = 0;
    ghostEatCombo = 0;
    for (const g of ghosts) g.reset();
}

function handleCollisions() {
    for (const g of ghosts) {
        if (g.r === pacman.r && g.c === pacman.c) {
            if (g.frightened && !g.eaten) {
                g.eaten = true; g.frightened = false;
                ghostEatCombo++; totalGhostsEaten++;
                const pts = 200 * ghostEatCombo;
                score += pts;
                spawnScorePopup(g.r, g.c, pts);
            } else if (!g.eaten) {
                lives--;
                if (lives <= 0) { gameOver(); return true; }
                resetPositions();
                gamePaused = true;
                clearTimers();
                activeTimeoutId = setTimeout(() => {
                    activeTimeoutId = null;
                    if (gameRunning) gamePaused = false;
                }, 1200);
                return true;
            }
        }
    }
    return false;
}

function update() {
    if (!gameRunning || gamePaused) return;
    frameCount++;

    // Pac-Man
    pacman.moveTimer++;
    pacman.moving = false;
    if (pacman.moveTimer >= pacman.moveDelay) {
        pacman.moveTimer = 0;
        const nr = pacman.r + pacman.nextDir.dr, nc = pacman.c + pacman.nextDir.dc;
        if (isWalkable(maze, nr, nc, false)) pacman.dir = { ...pacman.nextDir };
        const mr = pacman.r + pacman.dir.dr, mc = pacman.c + pacman.dir.dc;
        if (isWalkable(maze, mr, mc, false)) { pacman.r = mr; pacman.c = mc; pacman.moving = true; }
    }
    if (pacman.c < 0) pacman.c = COLS - 1;
    if (pacman.c >= COLS) pacman.c = 0;

    // Dot eating
    if (maze[pacman.r][pacman.c] === 0) {
        maze[pacman.r][pacman.c] = 2; score += 10; dotsEaten++;
        spawnScorePopup(pacman.r, pacman.c, 10);
    } else if (maze[pacman.r][pacman.c] === 3) {
        maze[pacman.r][pacman.c] = 2; score += 50; dotsEaten++;
        ghostEatCombo = 0;
        const fd = Math.max(100, diffConfig.frightDuration - (level - 1) * diffConfig.frightDecPerLevel);
        frightTimer = fd;
        for (const g of ghosts) { if (!g.inHouse && !g.eaten) g.frightened = true; }
        spawnScorePopup(pacman.r, pacman.c, 50);
    }

    // Fruit spawning (row 16 cols 13-14 are open in all 3 mazes)
    if (totalDots > 0) {
        const ratio = dotsEaten / totalDots;
        for (let i = 0; i < FRUITS.length; i++) {
            if (!fruitSpawned.includes(i) && ratio >= FRUITS[i].threshold && !activeFruit) {
                fruitSpawned.push(i);
                activeFruit = { r: 16, c: 13 + (i % 2), fruitIndex: i, timer: 600 };
            }
        }
    }

    // Fruit timer & collection
    if (activeFruit) {
        activeFruit.timer--;
        if (activeFruit.timer <= 0) { activeFruit = null; }
        else if (pacman.r === activeFruit.r && pacman.c === activeFruit.c) {
            const f = FRUITS[activeFruit.fruitIndex];
            score += f.points;
            collectedFruits.push(activeFruit.fruitIndex);
            spawnScorePopup(activeFruit.r, activeFruit.c, f.points, `${f.emoji} +${f.points}`);
            activeFruit = null;
        }
    }

    // Fright
    if (frightTimer > 0) {
        frightTimer--;
        if (frightTimer === 0) { for (const g of ghosts) g.frightened = false; ghostEatCombo = 0; }
    }

    // Check collision after Pac-Man moves (prevents head-on pass-through)
    if (handleCollisions()) return;

    // Ghost mode
    for (const g of ghosts) {
        if (g.inHouse || g.frightened || g.eaten) continue;
        g.modeTimer++;
        const cycle = g.modeTimer % (420 + 1200);
        g.mode = cycle < 420 ? 'scatter' : 'chase';
    }

    for (const g of ghosts) g.move();

    // Check collision after Ghosts move
    if (handleCollisions()) return;

    // Level clear
    if (dotsEaten >= totalDots) nextLevel();

    if (score > highScore) {
        highScore = score;
        localStorage.setItem('pacman-hi', highScore.toString());
    }
}

// ═══════════════════════════════════════════════════════════
//  COUNTDOWN & TIMERS
// ═══════════════════════════════════════════════════════════
function clearTimers() {
    if (activeCountdownId !== null) {
        clearInterval(activeCountdownId);
        activeCountdownId = null;
    }
    if (activeTimeoutId !== null) {
        clearTimeout(activeTimeoutId);
        activeTimeoutId = null;
    }
}

function runCountdown(callback) {
    clearTimers();
    const overlay = document.getElementById('countdown-overlay');
    const text    = document.getElementById('countdown-text');
    overlay.classList.remove('hidden');
    let count = 3;
    text.textContent = count; text.style.color = '';
    activeCountdownId = setInterval(() => {
        count--;
        if (count > 0) { text.textContent = count; }
        else if (count === 0) { text.textContent = 'GO!'; text.style.color = '#39ff14'; }
        else {
            clearInterval(activeCountdownId);
            activeCountdownId = null;
            overlay.classList.add('hidden');
            text.style.color = '';
            callback();
        }
    }, 700);
}

// ═══════════════════════════════════════════════════════════
//  LEVEL PROGRESSION
// ═══════════════════════════════════════════════════════════
function nextLevel() {
    level++;
    // Change maze every 3 levels
    currentMazeIndex = Math.floor((level - 1) / 3) % MAZES.length;
    // Increase ghost speed
    ghostSpeedMultiplier = 1 + (level - 1) * diffConfig.speedIncPerLevel;

    initMaze();
    resetPositions();
    createGhosts();

    gamePaused = true;
    const overlay = document.getElementById('level-overlay');
    document.getElementById('level-text').textContent = `LEVEL ${level}`;

    // Level-up badges
    const badges = [];
    badges.push(`Map ${currentMazeIndex + 1}`);
    badges.push(`Ghost speed ×${ghostSpeedMultiplier.toFixed(1)}`);
    if ((level - 1) % 3 === 0 && level > 1) badges.push('🗺️ New maze!');
    const fd = Math.max(100, diffConfig.frightDuration - (level - 1) * diffConfig.frightDecPerLevel);
    badges.push(`Fright: ${(fd / 60).toFixed(1)}s`);

    const badgesEl = document.getElementById('level-badges');
    badgesEl.innerHTML = badges.map((b, i) =>
        `<span class="level-badge${i === 0 || (b.includes('New') ? ' active' : '')}">${b}</span>`
    ).join('');

    const sub = document.getElementById('level-subtext');
    if ((level - 1) % 3 === 0 && level > 1) sub.textContent = '🗺️ NEW MAZE UNLOCKED!';
    else sub.textContent = 'GET READY!';

    overlay.classList.remove('hidden');
    clearTimers();
    activeTimeoutId = setTimeout(() => {
        activeTimeoutId = null;
        overlay.classList.add('hidden');
        if (gameRunning) runCountdown(() => { gamePaused = false; });
    }, 2000);
}

// ═══════════════════════════════════════════════════════════
//  START / PAUSE / QUIT / GAME OVER
// ═══════════════════════════════════════════════════════════
function startGame() {
    clearTimers();
    diffConfig = DIFFICULTY[selectedDifficulty];
    score = 0; lives = diffConfig.lives; level = 1;
    ghostSpeedMultiplier = 1; totalGhostsEaten = 0;
    currentMazeIndex = 0; frameCount = 0;

    initMaze(); createGhosts(); resetPositions();

    document.getElementById('gameover-overlay').classList.add('hidden');
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('level-overlay').classList.add('hidden');
    showScreen('game-screen');

    gamePaused = true; gameRunning = true;
    runCountdown(() => { gamePaused = false; });
}

function togglePause() {
    if (!gameRunning) return;
    if (!document.getElementById('countdown-overlay').classList.contains('hidden')) return;
    if (!document.getElementById('level-overlay').classList.contains('hidden')) return;
    gamePaused = !gamePaused;
    document.getElementById('pause-overlay').classList.toggle('hidden', !gamePaused);
}

function quitToMenu() {
    clearTimers();
    gameRunning = false; gamePaused = false;
    document.getElementById('countdown-overlay').classList.add('hidden');
    document.getElementById('level-overlay').classList.add('hidden');
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('gameover-overlay').classList.add('hidden');
    document.getElementById('menu-highscore').textContent = highScore;
    showScreen('main-menu');
}

function gameOver() {
    gameRunning = false;
    document.getElementById('final-score').textContent = score;
    document.getElementById('go-level').textContent = level;
    document.getElementById('go-ghosts').textContent = totalGhostsEaten;
    document.getElementById('gameover-overlay').classList.remove('hidden');
    document.getElementById('menu-highscore').textContent = highScore;
}

// ═══════════════════════════════════════════════════════════
//  DIFFICULTY SELECTION
// ═══════════════════════════════════════════════════════════
document.querySelectorAll('.diff-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.diff-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedDifficulty = card.dataset.diff;
    });
});

// ═══════════════════════════════════════════════════════════
//  EVENT LISTENERS
// ═══════════════════════════════════════════════════════════
document.getElementById('btn-play').addEventListener('click', () => startGame());
document.getElementById('btn-how').addEventListener('click', () => showScreen('how-to-play'));
document.getElementById('btn-algo-info').addEventListener('click', () => showScreen('dsa-screen'));
document.getElementById('btn-back-how').addEventListener('click', () => showScreen('main-menu'));
document.getElementById('btn-back-dsa').addEventListener('click', () => showScreen('main-menu'));
document.getElementById('btn-resume').addEventListener('click', () => togglePause());
document.getElementById('btn-quit').addEventListener('click', () => quitToMenu());
document.getElementById('btn-retry').addEventListener('click', () => startGame());
document.getElementById('btn-menu').addEventListener('click', () => quitToMenu());

// ═══════════════════════════════════════════════════════════
//  INPUT
// ═══════════════════════════════════════════════════════════
const KEY_MAP = {
    'ArrowUp':{ dr:-1, dc:0 }, 'w':{ dr:-1, dc:0 }, 'W':{ dr:-1, dc:0 },
    'ArrowDown':{ dr:1, dc:0 }, 's':{ dr:1, dc:0 }, 'S':{ dr:1, dc:0 },
    'ArrowLeft':{ dr:0, dc:-1 }, 'a':{ dr:0, dc:-1 }, 'A':{ dr:0, dc:-1 },
    'ArrowRight':{ dr:0, dc:1 }, 'd':{ dr:0, dc:1 }, 'D':{ dr:0, dc:1 },
};

document.addEventListener('keydown', (e) => {
    if (KEY_MAP[e.key]) { e.preventDefault(); pacman.nextDir = KEY_MAP[e.key]; }
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { if (gameRunning) togglePause(); }
});

document.querySelectorAll('.d-btn[data-dir]').forEach(btn => {
    const dirMap = { 'up':{ dr:-1, dc:0 }, 'down':{ dr:1, dc:0 }, 'left':{ dr:0, dc:-1 }, 'right':{ dr:0, dc:1 } };
    const handler = (e) => { e.preventDefault(); pacman.nextDir = dirMap[btn.dataset.dir]; };
    btn.addEventListener('touchstart', handler, { passive: false });
    btn.addEventListener('click', handler);
});

// ═══════════════════════════════════════════════════════════
//  GAME LOOP
// ═══════════════════════════════════════════════════════════
function gameLoop() {
    update();
    if (document.getElementById('game-screen').classList.contains('active')) render();
    requestAnimationFrame(gameLoop);
}

initMaze(); createGhosts();
requestAnimationFrame(gameLoop);
