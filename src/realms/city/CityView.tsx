import { Stage, Container, Graphics } from '@pixi/react';
import { useCityStore, TileType } from './cityLogic';
import { useEffect, useState, useRef } from 'react';
import { useGameState } from '../../state/gameState';
import { Realm } from '../../core/realms';
import { CityToolbar } from './CityToolbar';
import * as PIXI from 'pixi.js';

const TILE_SIZE = 32;

// Simple graphics component for a tile
const Tile = ({ x, y, type, onClick }: { x: number, y: number, type: TileType, onClick: () => void }) => {
    const draw = (g: PIXI.Graphics) => {
        g.clear();

        // Draw base grass
        g.beginFill(0x2F7D45); // sims-grass
        g.lineStyle(1, 0x266B39); // slightly darker border
        g.drawRect(0, 0, TILE_SIZE, TILE_SIZE);
        g.endFill();

        // Draw content
        if (type !== TileType.EMPTY) {
            let color = 0x000000;
            if (type === TileType.HOUSE) color = 0x3b82f6; // Blue
            if (type === TileType.BUSINESS) color = 0xeab308; // Yellow
            if (type === TileType.PARK) color = 0x00C896; // sims-accent

            // Shadow
            g.beginFill(0x000000, 0.2);
            g.drawRect(4, 4, TILE_SIZE - 8, TILE_SIZE - 8);
            g.endFill();

            // Building
            g.beginFill(color);
            g.lineStyle(2, 0xFFFFFF, 0.5);
            g.drawRect(2, 2, TILE_SIZE - 4, TILE_SIZE - 4);
            g.endFill();
        }
    };

    return <Graphics draw={draw} x={x * TILE_SIZE} y={y * TILE_SIZE} interactive={true} pointerdown={onClick} />;
};

export const CityView = () => {
    const { width, tiles, initializeCity, placeBuilding, demolishBuilding } = useCityStore();
    const { money, subtractMoney, setRealm, setLotId } = useGameState();

    // Camera state
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 100, y: 100 });
    const isDragging = useRef(false);
    const lastPos = useRef({ x: 0, y: 0 });

    // Tool state
    const [selectedTool, setSelectedTool] = useState<TileType>(TileType.HOUSE);

    useEffect(() => {
        if (tiles.length === 0) {
            initializeCity(20, 20);
        }
    }, []);

    const handleTileClick = (x: number, y: number, type: TileType) => {
        // If Bulldoze tool is selected
        if (selectedTool === TileType.EMPTY) {
            if (type !== TileType.EMPTY) {
                // Demolish
                const cost = 10;
                if (money >= cost) {
                    if (demolishBuilding(x, y)) {
                        subtractMoney(cost);
                    }
                } else {
                    alert("Not enough money to demolish!");
                }
            }
            return;
        }

        if (type === TileType.EMPTY) {
            // Build selected tool
            let cost = 0;
            if (selectedTool === TileType.HOUSE) cost = 100;
            if (selectedTool === TileType.BUSINESS) cost = 200;
            if (selectedTool === TileType.PARK) cost = 50;

            if (money >= cost) {
                if (placeBuilding(x, y, selectedTool)) {
                    subtractMoney(cost);
                }
            } else {
                alert("Not enough money!");
            }
        } else if (type === TileType.HOUSE) {
            // Enter Interior
            setLotId(`Lot-${x}-${y}`);
            setRealm(Realm.INTERIOR_VIEW);
        } else if (type === TileType.PARK) {
            // Enter Park TD
            setRealm(Realm.PARK_TD_VIEW);
        }
    };

    // Handle camera pan
    const onMouseDown = (e: React.MouseEvent) => {
        isDragging.current = true;
        lastPos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (isDragging.current) {
            const dx = e.clientX - lastPos.current.x;
            const dy = e.clientY - lastPos.current.y;
            setPosition(p => ({ x: p.x + dx, y: p.y + dy }));
            lastPos.current = { x: e.clientX, y: e.clientY };
        }
    };

    const onMouseUp = () => {
        isDragging.current = false;
    };

    const onWheel = (e: React.WheelEvent) => {
        const newScale = Math.max(0.5, Math.min(3, scale - e.deltaY * 0.001));
        setScale(newScale);
    };

    return (
        <div
            className="w-full h-full overflow-hidden relative"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onWheel={onWheel}
        >
            <Stage width={window.innerWidth} height={window.innerHeight} options={{ backgroundAlpha: 0 }}>
                <Container x={position.x} y={position.y} scale={scale}>
                    {/* Board Background Shadow */}
                    <Graphics draw={(g) => {
                        g.clear();
                        g.beginFill(0x000000, 0.2);
                        g.drawRect(10, 10, width * TILE_SIZE, 20 * TILE_SIZE); // Assuming height is 20
                        g.endFill();
                    }} />

                    {tiles.map((type, i) => {
                        const x = i % width;
                        const y = Math.floor(i / width);
                        return (
                            <Tile
                                key={`${x}-${y}`}
                                x={x}
                                y={y}
                                type={type}
                                onClick={() => handleTileClick(x, y, type)}
                            />
                        );
                    })}
                </Container>
            </Stage>

            <CityToolbar selectedTool={selectedTool} onSelectTool={setSelectedTool} />

            <div className="absolute top-24 left-4 text-sims-text bg-white/80 backdrop-blur p-3 rounded-xl shadow-sm pointer-events-none border border-sims-ui-border">
                <p className="text-xs font-bold uppercase text-gray-400 mb-1">Controls</p>
                <p className="text-xs">Drag to Pan • Scroll to Zoom</p>
            </div>
        </div>
    );
};
