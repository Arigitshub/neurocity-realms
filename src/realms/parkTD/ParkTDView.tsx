import { Stage, Container, Graphics, Text } from '@pixi/react';
import { useParkTDStore, Point } from './parkTDLogic';
import { useEffect, useRef } from 'react';
import { useGameState } from '../../state/gameState';
import { Realm } from '../../core/realms';
import * as PIXI from 'pixi.js';

const TILE_SIZE = 40;

const PathView = ({ path }: { path: Point[] }) => {
    const draw = (g: PIXI.Graphics) => {
        g.clear();
        g.lineStyle(20, 0x555555, 0.5); // Path background
        g.moveTo(path[0].x * TILE_SIZE + TILE_SIZE / 2, path[0].y * TILE_SIZE + TILE_SIZE / 2);
        for (let i = 1; i < path.length; i++) {
            g.lineTo(path[i].x * TILE_SIZE + TILE_SIZE / 2, path[i].y * TILE_SIZE + TILE_SIZE / 2);
        }
    };
    return <Graphics draw={draw} />;
};

const EnemyView = ({ x, y, hp, maxHp }: { x: number, y: number, hp: number, maxHp: number }) => {
    const draw = (g: PIXI.Graphics) => {
        g.clear();
        g.beginFill(0xff0000);
        g.drawCircle(0, 0, 10);
        g.endFill();

        // HP Bar
        g.beginFill(0x000000);
        g.drawRect(-10, -15, 20, 4);
        g.beginFill(0x00ff00);
        g.drawRect(-10, -15, 20 * (hp / maxHp), 4);
    };
    return <Graphics draw={draw} x={x * TILE_SIZE + TILE_SIZE / 2} y={y * TILE_SIZE + TILE_SIZE / 2} />;
};

const TowerView = ({ x, y }: { x: number, y: number }) => {
    const draw = (g: PIXI.Graphics) => {
        g.clear();
        g.beginFill(0x0000ff);
        g.drawRect(-15, -15, 30, 30);
        g.endFill();
        g.beginFill(0xccccff);
        g.drawCircle(0, 0, 10); // Turret
    };
    return <Graphics draw={draw} x={x * TILE_SIZE + TILE_SIZE / 2} y={y * TILE_SIZE + TILE_SIZE / 2} />;
};

export const ParkTDView = () => {
    const {
        width, height, path, enemies, towers, energy, lives, waveActive,
        initGame, startWave, updateGame, placeTower
    } = useParkTDStore();
    const { setRealm, addMoney } = useGameState();

    // Game Loop
    useEffect(() => {
        initGame();
        let lastTime = performance.now();
        let frameId: number;

        const loop = (time: number) => {
            const dt = (time - lastTime) / 1000;
            lastTime = time;
            updateGame(dt);
            frameId = requestAnimationFrame(loop);
        };
        frameId = requestAnimationFrame(loop);

        return () => cancelAnimationFrame(frameId);
    }, []);

    // Handle Win/Loss
    useEffect(() => {
        if (lives <= 0) {
            alert("Game Over!");
            setRealm(Realm.CITY_VIEW);
        }
    }, [lives]);

    const handleClick = (e: React.MouseEvent) => {
        // Convert screen to grid
        // Assuming canvas is at 0,0 for now or handling offset
        // Simple approximation
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left) / TILE_SIZE);
        const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);
        placeTower(x, y);
    };

    return (
        <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center">
            <div className="mb-4 text-white flex gap-8 text-xl font-bold">
                <span>Lives: {lives}</span>
                <span>Energy: {energy}</span>
                <button
                    onClick={startWave}
                    disabled={waveActive}
                    className={`px-4 py-1 rounded ${waveActive ? 'bg-gray-600' : 'bg-green-600 hover:bg-green-500'}`}
                >
                    {waveActive ? 'Wave Active...' : 'Start Wave'}
                </button>
                <button
                    onClick={() => { addMoney(100); setRealm(Realm.CITY_VIEW); }}
                    className="px-4 py-1 bg-red-600 rounded hover:bg-red-500"
                >
                    Exit
                </button>
            </div>

            <div className="border-4 border-slate-700 rounded overflow-hidden" onClick={handleClick}>
                <Stage width={width * TILE_SIZE} height={height * TILE_SIZE} options={{ backgroundColor: 0x222222 }}>
                    <Container>
                        <PathView path={path} />
                        {towers.map(t => <TowerView key={t.id} x={t.x} y={t.y} />)}
                        {enemies.map(e => <EnemyView key={e.id} x={e.x} y={e.y} hp={e.hp} maxHp={e.maxHp} />)}
                    </Container>
                </Stage>
            </div>
            <p className="text-gray-500 mt-2">Click to place tower (50 Energy)</p>
        </div>
    );
};
