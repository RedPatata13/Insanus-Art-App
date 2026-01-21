import React from "react";

interface ColorPickerProps {
  color: string;
  setColor: (color: string) => void;
}

const PRESET_COLORS = [
  "#000000", 
  "#4B5563", 
  "#EF4444", 
  "#F59E0B", 
  "#10B981", 
  "#3B82F6", 
  "#6366F1", 
  "#8B5CF6", 
  "#EC4899", 
  "#FFFFFF",
//   ""
];

const ColorPicker: React.FC<ColorPickerProps> = ({ color, setColor }) => {
  return (
    <div className="space-y-4 mb-1">
      <div className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="relative group h-10 w-10 shrink-0">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="w-full h-full rounded-md border border-gray-200 shadow-inner transition-transform group-hover:scale-105"
            style={{ backgroundColor: color }}
          />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-1">Current Hex</span>
          <input 
            type="text" 
            value={color.toUpperCase()} 
            onChange={(e) => setColor(e.target.value)}
            className="text-sm font-mono font-semibold text-gray-700 focus:outline-none bg-transparent"
          />
        </div>
        
      </div>
    
      <div className="grid grid-cols-5 gap-2 p-1">
        {PRESET_COLORS.map((preset) => (
          <button
            key={preset}
            onClick={() => setColor(preset)}
            className={`
              h-8 w-full rounded-md border transition-all hover:scale-110 active:scale-95
              ${color === preset ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200'}
            `}
            style={{ backgroundColor: preset }}
            title={preset}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;