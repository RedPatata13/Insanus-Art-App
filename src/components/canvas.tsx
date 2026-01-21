import { P5Canvas, type P5CanvasInstance } from "@p5-wrapper/react";

export interface CanvasProps {
  width?: number;
  height?: number;
  drawMode?: "Pointer" | "Brush" | "Eraser" | "Rectangle" | "Circle";
  color?: string;
  size?: number;
  layers?: { id: number; name: string }[];
  activeLayerId?: number;
  saveTriggerRef?: React.RefObject<(() => void) | null>;
  clearCanvasRef?: React.RefObject<(() => void) | null>;
  getBadAppledBoi: boolean;
}

const sketch = (p5: P5CanvasInstance) => {
  let canvasProps: CanvasProps = {
    drawMode: "Brush",
    color: "#000000",
    size: 8,
    layers: [],
    activeLayerId: 0,
    getBadAppledBoi: false
  };
  let badAppleVideo: any = null;
  let isVideoLoaded = false; 

  let graphicsLayers: Map<number, any> = new Map();
  let startPos: { x: number; y: number } | null = null;
  let currentPos: { x: number; y: number } | null = null;

  p5.updateWithProps = (props: any) => {
    canvasProps = { ...canvasProps, ...props };
    if (canvasProps.layers) {
      canvasProps.layers.forEach((l) => {
        if (!graphicsLayers.has(l.id)) {
          const newG = p5.createGraphics(800, 600);
          newG.clear();
          graphicsLayers.set(l.id, newG);
        }
      });

      const reactIds = new Set(canvasProps.layers.map((l) => l.id));
      for (const id of graphicsLayers.keys()) {
        if (!reactIds.has(id)) {
          graphicsLayers.delete(id);
        }
      }
      if (props.saveTriggerRef) {
      props.saveTriggerRef.current = () => {
        p5.saveCanvas("insanus-art-piece", "png");
      };

      if(props.getBadAppledBoi && !badAppleVideo){
        badAppleVideo = p5.createVideo('https://topologia-general.github.io/sketches/video/bad-apple.mp4', () => {
          badAppleVideo.volume(0.5);
          badAppleVideo.loop();
          isVideoLoaded = true;
        });
        badAppleVideo.hide();
      }

      if(badAppleVideo && isVideoLoaded){
        if(canvasProps.getBadAppledBoi) badAppleVideo.loop();
        else badAppleVideo.pause();
      }

      if(props.clearCanvasRef){
        props.clearCanvasRef.current = () => {
          graphicsLayers.forEach((g) => {
            g.clear();
          })
        }
      }
    }
    }
  };

  p5.setup = () => {
    p5.createCanvas(800, 600);
  };

  p5.draw = () => {
    p5.background(255);
    if (canvasProps.layers) {
      canvasProps.layers.forEach((layerMeta) => {
        const g = graphicsLayers.get(layerMeta.id);
        if (g) p5.image(g, 0, 0);
      });
    }
    //le bad apol
    if(canvasProps.getBadAppledBoi && isVideoLoaded){
      p5.blendMode(p5.DIFFERENCE);
      p5.image(badAppleVideo, 0, 0, p5.width, p5.height);
      p5.blendMode(p5.BLEND);
    }
    if (startPos && currentPos && (canvasProps.drawMode === "Rectangle" || canvasProps.drawMode === "Circle")) {
      p5.noFill();
      p5.stroke(canvasProps.color || "#000");
      p5.strokeWeight(canvasProps.size || 2);
      const { x: x0, y: y0 } = startPos;
      const { x: x1, y: y1 } = currentPos;

      if (canvasProps.drawMode === "Rectangle") {
        p5.rect(x0, y0, x1 - x0, y1 - y0);
      } else if (canvasProps.drawMode === "Circle") {
        p5.ellipse(x0, y0, x1 - x0, y1 - y0);
      }
    }
  };

  p5.mousePressed = () => {
    if (canvasProps.drawMode === "Rectangle" || canvasProps.drawMode === "Circle") {
      startPos = { x: p5.mouseX, y: p5.mouseY };
      currentPos = { x: p5.mouseX, y: p5.mouseY };
    } else if (canvasProps.drawMode === "Brush" || canvasProps.drawMode === "Eraser") {
      drawOnLayer(p5.mouseX, p5.mouseY, p5.mouseX, p5.mouseY);
    }
  };

  p5.mouseDragged = () => {
    if (canvasProps.drawMode === "Brush" || canvasProps.drawMode === "Eraser") {
      drawOnLayer(p5.pmouseX, p5.pmouseY, p5.mouseX, p5.mouseY);
    } else if (startPos) {
      currentPos = { x: p5.mouseX, y: p5.mouseY };
    }
  };

  p5.mouseReleased = () => {
    if (startPos && (canvasProps.drawMode === "Rectangle" || canvasProps.drawMode === "Circle")) {
      const layer = graphicsLayers.get(canvasProps.activeLayerId!);
      if (layer) {
        layer.noFill();
        layer.stroke(canvasProps.color);
        layer.strokeWeight(canvasProps.size);
        if (canvasProps.drawMode === "Rectangle") {
          layer.rect(startPos.x, startPos.y, p5.mouseX - startPos.x, p5.mouseY - startPos.y);
        } else if (canvasProps.drawMode === "Circle") {
          layer.ellipse(startPos.x, startPos.y, p5.mouseX - startPos.x, p5.mouseY - startPos.y);
        }
      }
    }
    startPos = null;
    currentPos = null;
  };

  function drawOnLayer(x0: number, y0: number, x1: number, y1: number) {
    const layer = graphicsLayers.get(canvasProps.activeLayerId!);
    if (!layer) return;
    
    if (canvasProps.drawMode === "Eraser") {
      layer.erase();
      layer.strokeWeight(canvasProps.size);
      layer.line(x0, y0, x1, y1);
      layer.noErase();
    } else {
      layer.stroke(canvasProps.color);
      layer.strokeWeight(canvasProps.size);
      layer.line(x0, y0, x1, y1);
    }
  }
};

function Canvas(props: CanvasProps) {
  return <P5Canvas sketch={sketch} {...props} />;
}

export default Canvas;