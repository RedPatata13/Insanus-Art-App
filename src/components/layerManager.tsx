import React from "react";

interface Layer {
  id: number;
  name: string;
}

interface LayerManagerProps {
  layers: Layer[];
  activeLayer: number;
  setActiveLayer: (id: number) => void;
  addLayer: () => void;
  removeLayer: (id: number) => void;
  moveLayer: (id: number, direction: "up" | "down") => void;
}

const LayerManager: React.FC<LayerManagerProps> = ({
  layers,
  activeLayer,
  setActiveLayer,
  addLayer,
  removeLayer,
  moveLayer,
}) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-2 border-b border-gray-100 bg-gray-50/50">
        <div className="flex gap-1">
          <button
            onClick={() => moveLayer(activeLayer, "up")}
            className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-600 border border-transparent hover:border-gray-200"
            title="Move Layer Up"
          >
            <span className="text-lg leading-none">↓</span>
          </button>
          <button
            onClick={() => moveLayer(activeLayer, "down")}
            className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-600 border border-transparent hover:border-gray-200"
            title="Move Layer Up"
          >
            <span className="text-lg leading-none">↑</span>
          </button>
        </div>
        
        <button
          onClick={addLayer}
          className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm"
        >
          + Add
        </button>
      </div>


      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {[...layers].reverse().map((layer) => (
          <div
            key={layer.id}
            onClick={() => setActiveLayer(layer.id)}
            className={`
              group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all border
              ${activeLayer === layer.id 
                ? "bg-blue-50 border-blue-200 shadow-sm" 
                : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"}
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${activeLayer === layer.id ? "bg-blue-500" : "bg-gray-300"}`} />
              <span className={`text-sm font-medium ${activeLayer === layer.id ? "text-blue-700" : "text-gray-600"}`}>
                {layer.name}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent selecting the layer when clicking delete
                removeLayer(layer.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-600 text-gray-400 transition-all"
              title="Remove Layer"
            >
              <span className="text-sm font-bold">✕</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayerManager;