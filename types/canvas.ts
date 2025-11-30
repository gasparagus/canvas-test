export type Tool =
  | 'select'
  | 'pan'
  | 'draw'
  | 'rectangle'
  | 'circle'
  | 'line'
  | 'text'
  | 'image';

export interface DrawingLine {
  id: string;
  type: 'line';
  points: number[];
  stroke: string;
  strokeWidth: number;
}

export interface Rectangle {
  id: string;
  type: 'rectangle';
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface Circle {
  id: string;
  type: 'circle';
  x: number;
  y: number;
  radius: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

export interface Line {
  id: string;
  type: 'straight-line';
  points: number[];
  stroke: string;
  strokeWidth: number;
}

export interface TextElement {
  id: string;
  type: 'text';
  x: number;
  y: number;
  text: string;
  fontSize: number;
  fill: string;
}

export interface ImageElement {
  id: string;
  type: 'image';
  x: number;
  y: number;
  width: number;
  height: number;
  src: string;
}

export type CanvasElement =
  | DrawingLine
  | Rectangle
  | Circle
  | Line
  | TextElement
  | ImageElement;

export interface CanvasState {
  elements: CanvasElement[];
  stagePosition: { x: number; y: number };
  stageScale: number;
}

export interface ToolSettings {
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  fontSize: number;
}
