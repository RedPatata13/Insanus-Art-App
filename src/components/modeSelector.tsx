import React, { useState } from "react";
import { type CanvasProps } from "./canvas";

interface ModeSelectorProps {
  drawMode: CanvasProps["drawMode"];
  setDrawMode: (mode: CanvasProps["drawMode"]) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ drawMode, setDrawMode }) => {
  const [hoveredMode, setHoveredMode] = useState<string | null>(null);
  const modes: CanvasProps["drawMode"][] = ["Pointer", "Brush", "Eraser", "Rectangle", "Circle"];

  const getIcon = (mode: string) => {
    switch (mode) {
      case "Pointer": return "🖱️";
      case "Brush": return "🖌️";
      case "Eraser": return "🧼";
      case "Rectangle": return "⬜";
      case "Circle": return "⭕";
      default: return "";
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {modes.map((mode) => {
        const isActive = drawMode === mode;
        const isHovered = hoveredMode === mode;

        return (
          <button
            key={mode}
            onClick={() => setDrawMode(mode)}
            onMouseEnter={() => setHoveredMode(mode)}
            onMouseLeave={() => setHoveredMode(null)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 16px",
              borderRadius: "8px",
              fontWeight: 500,
              fontSize: "14px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              border: isActive ? "1px solid #2563eb" : "1px solid #f3f4f6",
              // Logic: Active is Blue, Hover is Light Gray, Default is White
              backgroundColor: isActive 
                ? "#2563eb" 
                : (isHovered ? "#f3f4f6" : "#ffffff"),
              color: isActive ? "#ffffff" : "#4b5563",
              boxShadow: isActive ? "0 1px 2px rgba(0, 0, 0, 0.05)" : "none",
              width: "100%",
              textAlign: "left"
            }}
          >
            <span style={{ fontSize: "16px" }}>{getIcon(mode)}</span>
            {mode}
          </button>
        );
      })}
    </div>
  );
};

export default ModeSelector;