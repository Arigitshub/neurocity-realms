import { TileType } from './cityLogic';

interface CityToolbarProps {
    selectedTool: TileType;
    onSelectTool: (tool: TileType) => void;
}

export const CityToolbar = ({ selectedTool, onSelectTool }: CityToolbarProps) => {
    const tools = [
        { type: TileType.HOUSE, label: 'House', cost: 100, color: 'bg-blue-600' },
        { type: TileType.BUSINESS, label: 'Business', cost: 200, color: 'bg-yellow-600' },
        { type: TileType.PARK, label: 'Park', cost: 50, color: 'bg-green-600' },
        { type: TileType.EMPTY, label: 'Bulldoze', cost: 10, color: 'bg-red-600' },
    ];

    return (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/90 p-2 rounded-xl border border-slate-700 flex gap-2 shadow-xl pointer-events-auto">
            {tools.map((tool) => (
                <button
                    key={tool.label}
                    onClick={() => onSelectTool(tool.type)}
                    className={`
            flex flex-col items-center justify-center w-24 h-20 rounded-lg transition-all
            ${selectedTool === tool.type
                            ? `${tool.color} ring-2 ring-white scale-105`
                            : 'bg-slate-800 hover:bg-slate-700 text-gray-400'}
          `}
                >
                    <span className="font-bold text-white">{tool.label}</span>
                    <span className="text-xs text-white/80">${tool.cost}</span>
                </button>
            ))}
        </div>
    );
};
