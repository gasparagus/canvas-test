import { CanvasState } from '@/types/canvas';

const STORAGE_KEY = 'infinite-canvas-state';

export const saveCanvasState = (state: CanvasState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save canvas state:', error);
  }
};

export const loadCanvasState = (): CanvasState | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load canvas state:', error);
  }
  return null;
};

export const clearCanvasState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear canvas state:', error);
  }
};
