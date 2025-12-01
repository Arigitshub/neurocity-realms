import { create } from 'zustand';

export interface Point { x: number; y: number; }

export interface Enemy {
    id: string;
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    pathIndex: number; // The index of the path node they are moving TOWARDS
    speed: number;
    frozen: boolean;
}

export interface Tower {
    id: string;
    x: number;
    y: number;
    range: number;
    damage: number;
    cooldown: number;
    lastFired: number;
    type: 'BASIC' | 'SNIPER';
}

export interface Projectile {
    id: string;
    x: number;
    y: number;
    targetId: string;
    speed: number;
    damage: number;
}

interface ParkTDState {
    width: number;
    height: number;
    path: Point[];
    enemies: Enemy[];
    towers: Tower[];
    projectiles: Projectile[];
    wave: number;
    waveActive: boolean;
    energy: number;
    lives: number;

    // Actions
    initGame: () => void;
    startWave: () => void;
    updateGame: (dt: number) => void; // dt in seconds
    placeTower: (x: number, y: number) => boolean;
}

// Hardcoded path for 20x12 grid
const PATH: Point[] = [
    { x: 0, y: 2 },
    { x: 5, y: 2 },
    { x: 5, y: 8 },
    { x: 12, y: 8 },
    { x: 12, y: 4 },
    { x: 18, y: 4 },
    { x: 18, y: 10 },
    { x: 20, y: 10 } // Exit
];

export const useParkTDStore = create<ParkTDState>((set, get) => ({
    width: 20,
    height: 12,
    path: PATH,
    enemies: [],
    towers: [],
    projectiles: [],
    wave: 1,
    waveActive: false,
    energy: 150,
    lives: 20,

    initGame: () => {
        set({
            enemies: [],
            towers: [],
            projectiles: [],
            wave: 1,
            waveActive: false,
            energy: 150,
            lives: 20,
        });
    },

    startWave: () => {
        // Spawn a simple wave
        const { wave } = get();
        const count = 5 + wave * 2;
        const newEnemies: Enemy[] = [];

        for (let i = 0; i < count; i++) {
            newEnemies.push({
                id: `e-${Date.now()}-${i}`,
                x: -1 - (i * 1.5), // Staggered spawn outside map
                y: PATH[0].y,
                hp: 20 + wave * 10,
                maxHp: 20 + wave * 10,
                pathIndex: 1, // Moving towards index 1
                speed: 2 + (wave * 0.1),
                frozen: false,
            });
        }

        set({ waveActive: true, enemies: newEnemies });
    },

    placeTower: (x, y) => {
        const { energy, towers, path } = get();
        const cost = 50;
        if (energy < cost) return false;

        // Check collision with path (simple check: distance to any path segment < 1)
        // Actually, just check if it's ON the path line segments.
        // For grid based, we can just check if (x,y) is in the path list? 
        // The path is points, but enemies move between them. 
        // Let's assume towers can be placed anywhere except exactly on the path nodes for now to simplify.
        // Better: Check distance to line segment.

        // Simple grid check:
        const isTowerAtLoc = towers.some(t => Math.round(t.x) === x && Math.round(t.y) === y);
        if (isTowerAtLoc) return false;

        set({
            towers: [...towers, {
                id: `t-${Date.now()}`,
                x, y,
                range: 4,
                damage: 10,
                cooldown: 0.5,
                lastFired: 0,
                type: 'BASIC'
            }],
            energy: energy - cost
        });
        return true;
    },

    updateGame: (dt) => {
        const state = get();
        if (!state.waveActive) return;

        let { enemies, towers, projectiles, lives, waveActive, energy } = state;
        const now = Date.now() / 1000;

        // 1. Move Enemies
        const nextEnemies: Enemy[] = [];
        let livesLost = 0;

        enemies.forEach(e => {
            if (e.hp <= 0) {
                energy += 5; // Reward
                return;
            }

            const target = state.path[e.pathIndex];
            if (!target) {
                // Reached end
                livesLost++;
                return;
            }

            const dx = target.x - e.x;
            const dy = target.y - e.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const moveDist = e.speed * dt;

            if (dist <= moveDist) {
                // Reached node
                e.x = target.x;
                e.y = target.y;
                e.pathIndex++;
                if (e.pathIndex >= state.path.length) {
                    livesLost++; // Reached end
                } else {
                    nextEnemies.push(e);
                }
            } else {
                e.x += (dx / dist) * moveDist;
                e.y += (dy / dist) * moveDist;
                nextEnemies.push(e);
            }
        });

        // 2. Towers Fire
        towers = towers.map(t => {
            if (now - t.lastFired >= t.cooldown) {
                // Find target
                const target = nextEnemies.find(e => {
                    const dist = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
                    return dist <= t.range;
                });

                if (target) {
                    // Instant hit for now (simpler than projectiles)
                    target.hp -= t.damage;
                    return { ...t, lastFired: now };
                }
            }
            return t;
        });

        // Check wave end
        if (nextEnemies.length === 0 && livesLost === 0 && enemies.length > 0) {
            // All killed
            waveActive = false;
        } else if (nextEnemies.length === 0 && enemies.length > 0) {
            // All gone (died or reached end)
            waveActive = false;
        }

        set({
            enemies: nextEnemies,
            towers,
            lives: lives - livesLost,
            waveActive: nextEnemies.length > 0,
            energy
        });
    }
}));
