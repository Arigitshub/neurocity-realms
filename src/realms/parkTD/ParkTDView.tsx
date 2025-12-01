import { Stage, Container, Graphics } from '@pixi/react';
import { useParkTDStore } from './parkTDLogic';
import { useEffect } from 'react';
import { useGameState } from '../../state/gameState';
import { Realm } from '../../core/realms';

export const ParkTDView = () => {
    const {
        path, enemies, towers, energy, lives, waveActive, wave,
        initGame, startWave, updateGame, placeTower
    } = useParkTDStore();
    const { setRealm } = useGameState();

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
        // Assuming canvas is centered and 800x600
        // We need to account for the canvas position relative to the window
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left) / 40);
        const y = Math.floor((e.clientY - rect.top) / 40);
        placeTower(x, y);
    };

    return (
        <div className="w-full h-full relative flex items-center justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-sims-ui-border" onClick={handleClick}>
                <Stage width={800} height={600} options={{ backgroundColor: 0x2F7D45 }}>
                    <Container>
                        {/* Path */}
                        <Graphics draw={(g) => {
                            g.clear();
                            g.lineStyle(40, 0x323843); // Road color
                            g.moveTo(path[0].x * 40, path[0].y * 40);
                            for (let i = 1; i < path.length; i++) {
                                g.lineTo(path[i].x * 40, path[i].y * 40);
                            }
                        }} />

                        {/* Towers */}
                        {towers.map(t => (
                            <Graphics key={t.id} draw={(g) => {
                                g.clear();
                                g.beginFill(0x3b82f6);
                                g.drawCircle(t.x * 40, t.y * 40, 15);
                                g.endFill();
                            }} />
                        ))}

                        {/* Enemies */}
                        {enemies.map(e => (
                            <Graphics key={e.id} draw={(g) => {
                                g.clear();
                                g.beginFill(0xF97373); // Danger color
                                g.drawCircle(e.x * 40, e.y * 40, 10);
                                g.endFill();
                                // HP Bar
                                g.beginFill(0x000000);
                                g.drawRect(e.x * 40 - 10, e.y * 40 - 20, 20, 4);
                                g.beginFill(0x00ff00);
                                g.drawRect(e.x * 40 - 10, e.y * 40 - 20, 20 * (e.hp / e.maxHp), 4);
                            }} />
                        ))}
                    </Container>
                </Stage>
            </div>

            {/* UI Overlay */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-sims-ui/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-sims-ui-border flex gap-8 pointer-events-none">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-400 font-bold uppercase">Lives</span>
                    <span className="text-2xl font-bold text-sims-danger">{lives}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-400 font-bold uppercase">Energy</span>
                    <span className="text-2xl font-bold text-yellow-500">{energy}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-400 font-bold uppercase">Wave</span>
                    <span className="text-2xl font-bold text-sims-text">{wave}</span>
                </div>
            </div>

            <div className="absolute bottom-8 flex gap-4 pointer-events-auto">
                <button
                    onClick={startWave}
                    disabled={waveActive}
                    className={`
            px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all
            ${waveActive
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-sims-accent hover:bg-emerald-500 hover:-translate-y-1'}
          `}
                >
                    {waveActive ? 'Wave in Progress...' : 'Start Wave'}
                </button>

                <button
                    onClick={() => setRealm(Realm.CITY_VIEW)}
                    className="px-8 py-3 rounded-xl font-bold bg-white text-sims-text shadow-lg hover:bg-gray-50 transition-all border border-sims-ui-border"
                >
                    Exit Park
                </button>
            </div>

            {/* Instructions */}
            <div className="absolute top-24 left-4 bg-white/80 backdrop-blur p-3 rounded-xl shadow-sm pointer-events-none border border-sims-ui-border max-w-xs">
                <p className="text-sm text-sims-text">Click anywhere to place a tower (Cost: 50 Energy)</p>
            </div>
        </div>
    );
};
