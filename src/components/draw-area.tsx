import React, { useState, useRef } from "react";
import { type CanvasProps } from "./canvas";
import Canvas from "./canvas";
import ColorPicker from "./colorPicker";
import LayerManager from "./layerManager";
import ModeSelector from "./modeSelector";

const SizePicker = ({ size, setSize, color }: { size: number; setSize: (s: number) => void; color: string }) => (
  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3">
    <div className="flex justify-between items-center">
      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Brush Size</label>
      <span className="text-sm font-mono font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{size}px</span>
    </div>
    <input
      type="range"
      min="1"
      max="50"
      value={size}
      onChange={(e) => setSize(Number(e.target.value))}
      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
    />
    <div className="h-12 w-full bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
      <div 
        className="rounded-full transition-all duration-150 shadow-sm"
        style={{ width: `${size}px`, height: `${size}px`, backgroundColor: color }}
      />
    </div>
  </div>
);

const DrawArea: React.FC = () => {
  const [drawMode, setDrawMode] = useState<CanvasProps["drawMode"]>("Brush");
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(8);
  
  const [layers, setLayers] = useState([{ id: 1, name: "Layer 1" }]);
  const [activeLayer, setActiveLayer] = useState(1);
  const [nextId, setNextId] = useState(2);

  const [getBadAppledBoi, setBadAppleMode] = useState(false);

  const addLayer = () => {
    const newLayer = { id: nextId, name: `Layer ${nextId}` };
    
    setLayers([...layers, newLayer]);
    setActiveLayer(newLayer.id);
    
    setNextId(prev => prev + 1);
  };

  const removeLayer = (id: number) => {
    if (layers.length === 1) return;
    const filtered = layers.filter(l => l.id !== id);
    setLayers(filtered);
    
    if (activeLayer === id) {
      setActiveLayer(filtered[filtered.length - 1].id);
    }
  };


  const moveLayer = (id: number, direction: "up" | "down") => {
    const idx = layers.findIndex(l => l.id === id);
    if (direction === "up" && idx === 0) return;
    if (direction === "down" && idx === layers.length - 1) return;
    const newLayers = [...layers];
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    [newLayers[idx], newLayers[swapIdx]] = [newLayers[swapIdx], newLayers[idx]];
    setLayers(newLayers);

  };
    const saveTriggerRef = useRef<(() => void) | null>(null);
    const saveDrawing = () => {
    if (saveTriggerRef.current) {
      saveTriggerRef.current();
    }
  };

  const clearCanvasRef = useRef<(() => void) | null>(null);
const clearCanvas = () => {
  if (window.confirm("Are you sure you want to clear all layers? This cannot be undone.")) {
    if (clearCanvasRef.current) {
      clearCanvasRef.current();
    }
  }
};

  return (
    <div className="flex h-screen w-full bg-gray-100 overflow-hidden">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col gap-6 shadow-sm z-10 px-2">
        <div className="">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Tools</h4>
          <ModeSelector drawMode={drawMode} setDrawMode={setDrawMode} />
        </div>
        <SizePicker size={size} setSize={setSize} color={color} />
        <div className="mt-4">
          <button
            onClick={() => setBadAppleMode(!getBadAppledBoi)}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: getBadAppledBoi ? "#000" : "#fff",
              color: getBadAppledBoi ? "#fff" : "#000",
              border: "2px solid #000",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s"
            }}
          >
            <span>🍎</span> {getBadAppledBoi ? "Stop Bad Apple" : "Bad Apple Mode"}
          </button>
        </div>
        <div className="mt-auto px-2 pb-4">
          <button
            onClick={clearCanvas}
            style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "transparent",
                color: "#dc2626", // Red-600
                border: "1px solid #fee2e2",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s",
                marginBottom: "8px",
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#fef2f2";
                e.currentTarget.style.borderColor = "#f87171";
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "#fee2e2";
            }}
        >
      <span>🗑️</span> Clear Canvas
    </button>
          <button
            onClick={saveDrawing}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#10b981", // Emerald green
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "background-color 0.2s"
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#10b981")}
          >
            <span>💾</span> Save Drawing
          </button>
        </div>
      </aside>

      <main className="flex-1 relative bg-gray-200 flex items-center justify-center p-8 overflow-auto">
        <div className="shadow-2xl rounded bg-white border border-gray-300 ring-1 ring-black/5">
        <Canvas
            width={800}
            height={600}
            drawMode={drawMode}
            color={color}
            size={size}
            layers={layers}           
            activeLayerId={activeLayer} 
            saveTriggerRef={saveTriggerRef}
            getBadAppledBoi={getBadAppledBoi}
            clearCanvasRef={clearCanvasRef}
        />
        </div>
      </main>

      <aside className="w-72 bg-white border-l border-gray-200 p-4 flex flex-col gap-6 shadow-sm z-10">
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Colors</h4>
          <div className="p-1 bg-gray-50 rounded-lg border border-gray-100">
            <ColorPicker color={color} setColor={setColor} />
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Layers</h4>
          <div className="flex-1 overflow-y-auto pr-1">
            <LayerManager
              layers={layers}
              activeLayer={activeLayer}
              setActiveLayer={setActiveLayer}
              addLayer={addLayer}
              removeLayer={removeLayer}
              moveLayer={moveLayer}
            />
          </div>
        </div>
      </aside>
    </div>
  );
};

export default DrawArea;