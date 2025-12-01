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
        g.lineStyle(1, 0x333333);

        let color = 0x1a1a1a; // Empty
        if (type === TileType.HOUSE) color = 0x3b82f6; // Blue
        if (type === TileType.BUSINESS) color = 0xeab308; // Yellow
        if (type === TileType.PARK) color = 0x22c55e; // Green

        g.beginFill(color);
        g.drawRect(0, 0, TILE_SIZE, TILE_SIZE);
        g.endFill();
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
            className="w-full h-full bg-slate-900 overflow-hidden relative"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onWheel={onWheel}
        >
            <Stage width={window.innerWidth} height={window.innerHeight} options={{ backgroundColor: 0x0f172a }}>
                <Container x={position.x} y={position.y} scale={scale}>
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

            <div className="absolute top-20 left-4 text-white bg-black/50 p-2 rounded pointer-events-none">
                <p className="text-xs text-gray-400">Controls: Drag to Pan, Scroll to Zoom</p>
                <p className="text-xs text-gray-400">Click Empty: Build Selected</p>
                <p className="text-xs text-gray-400">Click House/Park: Enter Realm</p>
            </div>
        </div>
    );
};
