import React from "react";

interface SizePickerProps {
  size: number;
  setSize: (size: number) => void;
  color: string;
}

const SizePicker: React.FC<SizePickerProps> = ({ size, setSize, color }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Brush Size
        </label>
        <span className="text-sm font-mono font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
          {size}px
        </span>
      </div>

      <input
        type="range"
        min="1"
        max="50"
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
      />

      <div className="h-16 w-full bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
        <div 
          className="rounded-full transition-all duration-150 ease-out shadow-sm"
          style={{ 
            width: `${size}px`, 
            height: `${size}px`, 
            backgroundColor: color 
          }}
        />
      </div>
    </div>
  );
};

export default SizePicker;