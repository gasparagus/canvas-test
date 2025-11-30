'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Stage, Layer, Line, Rect, Circle as KonvaCircle, Text, Image as KonvaImage } from 'react-konva';
import Konva from 'konva';
import {
  Tool,
  CanvasElement,
  ToolSettings,
  DrawingLine,
  Rectangle,
  Circle,
  Line as LineType,
  TextElement,
  ImageElement,
} from '@/types/canvas';
import { saveCanvasState, loadCanvasState } from '@/lib/storage';
import Toolbar from './Toolbar';

const INITIAL_SETTINGS: ToolSettings = {
  strokeColor: '#000000',
  fillColor: '#3b82f6',
  strokeWidth: 2,
  fontSize: 24,
};

export default function InfiniteCanvas() {
  const [tool, setTool] = useState<Tool>('pan');
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [settings, setSettings] = useState<ToolSettings>(INITIAL_SETTINGS);
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });
  const [stageScale, setStageScale] = useState(1);

  const stageRef = useRef<Konva.Stage>(null);
  const currentShapeRef = useRef<string | null>(null);
  const [images, setImages] = useState<Map<string, HTMLImageElement>>(new Map());

  // Load canvas state on mount
  useEffect(() => {
    const savedState = loadCanvasState();
    if (savedState) {
      setElements(savedState.elements);
      setStagePos(savedState.stagePosition);
      setStageScale(savedState.stageScale);
    }
  }, []);

  // Auto-save canvas state
  useEffect(() => {
    const timer = setTimeout(() => {
      saveCanvasState({
        elements,
        stagePosition: stagePos,
        stageScale,
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [elements, stagePos, stageScale]);

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();

    const stage = stageRef.current;
    if (!stage) return;

    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };

    const newScale = e.evt.deltaY > 0 ? oldScale * 0.9 : oldScale * 1.1;
    setStageScale(newScale);

    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    setStagePos(newPos);
  };

  const getPointerPosition = () => {
    const stage = stageRef.current;
    if (!stage) return null;

    const pos = stage.getPointerPosition();
    if (!pos) return null;

    return {
      x: (pos.x - stagePos.x) / stageScale,
      y: (pos.y - stagePos.y) / stageScale,
    };
  };

  const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (tool === 'select' || tool === 'pan') return;

    const pos = getPointerPosition();
    if (!pos) return;

    setIsDrawing(true);
    const id = Date.now().toString();
    currentShapeRef.current = id;

    if (tool === 'draw') {
      const newLine: DrawingLine = {
        id,
        type: 'line',
        points: [pos.x, pos.y],
        stroke: settings.strokeColor,
        strokeWidth: settings.strokeWidth,
      };
      setElements([...elements, newLine]);
    } else if (tool === 'rectangle') {
      const newRect: Rectangle = {
        id,
        type: 'rectangle',
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        fill: settings.fillColor,
        stroke: settings.strokeColor,
        strokeWidth: settings.strokeWidth,
      };
      setElements([...elements, newRect]);
    } else if (tool === 'circle') {
      const newCircle: Circle = {
        id,
        type: 'circle',
        x: pos.x,
        y: pos.y,
        radius: 0,
        fill: settings.fillColor,
        stroke: settings.strokeColor,
        strokeWidth: settings.strokeWidth,
      };
      setElements([...elements, newCircle]);
    } else if (tool === 'line') {
      const newLine: LineType = {
        id,
        type: 'straight-line',
        points: [pos.x, pos.y, pos.x, pos.y],
        stroke: settings.strokeColor,
        strokeWidth: settings.strokeWidth,
      };
      setElements([...elements, newLine]);
    } else if (tool === 'text') {
      const text = prompt('Enter text:');
      if (text) {
        const newText: TextElement = {
          id,
          type: 'text',
          x: pos.x,
          y: pos.y,
          text,
          fontSize: settings.fontSize,
          fill: settings.strokeColor,
        };
        setElements([...elements, newText]);
      }
      setIsDrawing(false);
      currentShapeRef.current = null;
    }
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!isDrawing || !currentShapeRef.current) return;

    const pos = getPointerPosition();
    if (!pos) return;

    const currentId = currentShapeRef.current;

    setElements((prevElements) =>
      prevElements.map((element) => {
        if (element.id !== currentId) return element;

        if (tool === 'draw' && element.type === 'line') {
          return {
            ...element,
            points: [...element.points, pos.x, pos.y],
          };
        } else if (tool === 'rectangle' && element.type === 'rectangle') {
          return {
            ...element,
            width: pos.x - element.x,
            height: pos.y - element.y,
          };
        } else if (tool === 'circle' && element.type === 'circle') {
          const radius = Math.sqrt(
            Math.pow(pos.x - element.x, 2) + Math.pow(pos.y - element.y, 2)
          );
          return {
            ...element,
            radius,
          };
        } else if (tool === 'line' && element.type === 'straight-line') {
          return {
            ...element,
            points: [element.points[0], element.points[1], pos.x, pos.y],
          };
        }

        return element;
      })
    );
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    currentShapeRef.current = null;
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear the canvas?')) {
      setElements([]);
    }
  };

  const handleSave = () => {
    saveCanvasState({
      elements,
      stagePosition: stagePos,
      stageScale,
    });
    alert('Canvas saved!');
  };

  const handleLoad = () => {
    const savedState = loadCanvasState();
    if (savedState) {
      setElements(savedState.elements);
      setStagePos(savedState.stagePosition);
      setStageScale(savedState.stageScale);
      alert('Canvas loaded!');
    } else {
      alert('No saved canvas found!');
    }
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.src = e.target?.result as string;
      img.onload = () => {
        const id = Date.now().toString();
        const newImage: ImageElement = {
          id,
          type: 'image',
          x: -stagePos.x / stageScale + 100,
          y: -stagePos.y / stageScale + 100,
          width: img.width,
          height: img.height,
          src: e.target?.result as string,
        };

        setImages(new Map(images.set(id, img)));
        setElements([...elements, newImage]);
      };
    };
    reader.readAsDataURL(file);
  };

  const renderElement = (element: CanvasElement) => {
    const commonProps = {
      key: element.id,
      draggable: tool === 'select',
      onClick: () => tool === 'select' && setSelectedId(element.id),
      onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => {
        setElements((prevElements) =>
          prevElements.map((el) =>
            el.id === element.id
              ? { ...el, x: e.target.x(), y: e.target.y() }
              : el
          )
        );
      },
    };

    switch (element.type) {
      case 'line':
        return (
          <Line
            {...commonProps}
            points={element.points}
            stroke={element.stroke}
            strokeWidth={element.strokeWidth}
            tension={0.5}
            lineCap="round"
            lineJoin="round"
          />
        );

      case 'rectangle':
        return (
          <Rect
            {...commonProps}
            x={element.x}
            y={element.y}
            width={element.width}
            height={element.height}
            fill={element.fill}
            stroke={element.stroke}
            strokeWidth={element.strokeWidth}
          />
        );

      case 'circle':
        return (
          <KonvaCircle
            {...commonProps}
            x={element.x}
            y={element.y}
            radius={element.radius}
            fill={element.fill}
            stroke={element.stroke}
            strokeWidth={element.strokeWidth}
          />
        );

      case 'straight-line':
        return (
          <Line
            {...commonProps}
            points={element.points}
            stroke={element.stroke}
            strokeWidth={element.strokeWidth}
            lineCap="round"
          />
        );

      case 'text':
        return (
          <Text
            {...commonProps}
            x={element.x}
            y={element.y}
            text={element.text}
            fontSize={element.fontSize}
            fill={element.fill}
          />
        );

      case 'image': {
        const img = images.get(element.id);
        if (!img) {
          const newImg = new window.Image();
          newImg.src = element.src;
          newImg.onload = () => {
            setImages(new Map(images.set(element.id, newImg)));
          };
          return null;
        }

        return (
          <KonvaImage
            {...commonProps}
            x={element.x}
            y={element.y}
            image={img}
            width={element.width}
            height={element.height}
          />
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-gray-100">
      <Toolbar
        currentTool={tool}
        onToolChange={setTool}
        settings={settings}
        onSettingsChange={setSettings}
        onClear={handleClear}
        onSave={handleSave}
        onLoad={handleLoad}
        onImageUpload={handleImageUpload}
      />

      <div className="w-full h-full">
        <Stage
          ref={stageRef}
          width={window.innerWidth}
          height={window.innerHeight}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          draggable={tool === 'pan'}
          x={stagePos.x}
          y={stagePos.y}
          scaleX={stageScale}
          scaleY={stageScale}
          onDragEnd={(e) => {
            setStagePos({ x: e.target.x(), y: e.target.y() });
          }}
        >
          <Layer>
            {/* Grid background */}
            <Rect
              x={-10000}
              y={-10000}
              width={20000}
              height={20000}
              fill="white"
            />

            {elements.map(renderElement)}
          </Layer>
        </Stage>
      </div>

      {/* Instructions */}
      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm">
        <h3 className="font-semibold text-gray-800 mb-2">Quick Guide</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• <strong>Pan:</strong> Select pan tool or drag with pan mode</li>
          <li>• <strong>Zoom:</strong> Use mouse wheel to zoom in/out</li>
          <li>• <strong>Draw:</strong> Click and drag to draw freehand</li>
          <li>• <strong>Shapes:</strong> Click and drag to create shapes</li>
          <li>• <strong>Select:</strong> Drag elements to move them</li>
          <li>• <strong>Auto-save:</strong> Canvas saves automatically</li>
        </ul>
      </div>
    </div>
  );
}
