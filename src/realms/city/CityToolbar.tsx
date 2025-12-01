import { TileType } from './cityLogic';
import { Home, Briefcase, Trees, Hammer } from 'lucide-react';

interface CityToolbarProps {
    selectedTool: TileType;
    onSelectTool: (tool: TileType) => void;
}

export const CityToolbar = ({ selectedTool, onSelectTool }: CityToolbarProps) => {
    const tools = [
        { type: TileType.HOUSE, label: 'House', cost: 100, icon: Home, color: 'text-blue-500' },
        { type: TileType.BUSINESS, label: 'Business', cost: 200, icon: Briefcase, color: 'text-yellow-500' },
        { type: TileType.PARK, label: 'Park', cost: 50, icon: Trees, color: 'text-green-500' },
        { type: TileType.EMPTY, label: 'Bulldoze', cost: 10, icon: Hammer, color: 'text-sims-danger' },
    ];

    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-sims-ui/90 backdrop-blur-sm p-2 rounded-2xl border border-sims-ui-border flex gap-3 shadow-2xl pointer-events-auto">
            {tools.map((tool) => {
                const isSelected = selectedTool === tool.type;
                const Icon = tool.icon;

                return (
                    <button
                        key={tool.label}
                        onClick={() => onSelectTool(tool.type)}
                        className={`
              flex flex-col items-center justify-center w-20 h-20 rounded-xl transition-all duration-200
              ${isSelected
                                ? 'bg-gray-100 scale-110 shadow-inner ring-2 ring-sims-accent'
                                : 'hover:bg-gray-50 hover:-translate-y-1'}
            `}
                    >
                        <div className={`p-2 rounded-full ${isSelected ? 'bg-white shadow-sm' : ''}`}>
                            <Icon size={24} className={tool.color} />
                        </div>
                        <span className={`text-xs font-bold mt-1 ${isSelected ? 'text-sims-text' : 'text-gray-400'}`}>
                            {tool.label}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">${tool.cost}</span>
                    </button>
                );
            })}
        </div>
    );
};
