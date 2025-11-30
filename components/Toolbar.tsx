'use client';

import { Tool, ToolSettings } from '@/types/canvas';
import {
  MousePointer2,
  Hand,
  Pen,
  Square,
  Circle,
  Minus,
  Type,
  Image,
  Download,
  Upload,
  Trash2,
} from 'lucide-react';
import { SketchPicker } from 'react-color';
import { useState } from 'react';

interface ToolbarProps {
  currentTool: Tool;
  onToolChange: (tool: Tool) => void;
  settings: ToolSettings;
  onSettingsChange: (settings: ToolSettings) => void;
  onClear: () => void;
  onSave: () => void;
  onLoad: () => void;
  onImageUpload: (file: File) => void;
}

export default function Toolbar({
  currentTool,
  onToolChange,
  settings,
  onSettingsChange,
  onClear,
  onSave,
  onLoad,
  onImageUpload,
}: ToolbarProps) {
  const [showStrokePicker, setShowStrokePicker] = useState(false);
  const [showFillPicker, setShowFillPicker] = useState(false);

  const tools: { id: Tool; icon: React.ReactNode; label: string }[] = [
    { id: 'select', icon: <MousePointer2 size={20} />, label: 'Select' },
    { id: 'pan', icon: <Hand size={20} />, label: 'Pan' },
    { id: 'draw', icon: <Pen size={20} />, label: 'Draw' },
    { id: 'rectangle', icon: <Square size={20} />, label: 'Rectangle' },
    { id: 'circle', icon: <Circle size={20} />, label: 'Circle' },
    { id: 'line', icon: <Minus size={20} />, label: 'Line' },
    { id: 'text', icon: <Type size={20} />, label: 'Text' },
    { id: 'image', icon: <Image size={20} />, label: 'Image' },
  ];

  return (
    <div className="fixed top-4 left-4 bg-white rounded-lg shadow-lg p-4 space-y-4 z-10">
      {/* Tools */}
      <div className="space-y-2">
        <div className="text-sm font-semibold text-gray-700">Tools</div>
        <div className="grid grid-cols-2 gap-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                currentTool === tool.id ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
              }`}
              title={tool.label}
            >
              {tool.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Color Settings */}
      <div className="space-y-2 border-t pt-4">
        <div className="text-sm font-semibold text-gray-700">Colors</div>

        <div className="space-y-2">
          <div>
            <label className="text-xs text-gray-600">Stroke</label>
            <div className="relative">
              <button
                onClick={() => setShowStrokePicker(!showStrokePicker)}
                className="w-full h-8 rounded border-2 border-gray-300"
                style={{ backgroundColor: settings.strokeColor }}
              />
              {showStrokePicker && (
                <div className="absolute left-0 top-10 z-20">
                  <div
                    className="fixed inset-0"
                    onClick={() => setShowStrokePicker(false)}
                  />
                  <SketchPicker
                    color={settings.strokeColor}
                    onChange={(color) =>
                      onSettingsChange({ ...settings, strokeColor: color.hex })
                    }
                  />
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-600">Fill</label>
            <div className="relative">
              <button
                onClick={() => setShowFillPicker(!showFillPicker)}
                className="w-full h-8 rounded border-2 border-gray-300"
                style={{ backgroundColor: settings.fillColor }}
              />
              {showFillPicker && (
                <div className="absolute left-0 top-10 z-20">
                  <div
                    className="fixed inset-0"
                    onClick={() => setShowFillPicker(false)}
                  />
                  <SketchPicker
                    color={settings.fillColor}
                    onChange={(color) =>
                      onSettingsChange({ ...settings, fillColor: color.hex })
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stroke Width */}
      <div className="space-y-2 border-t pt-4">
        <label className="text-xs text-gray-600">Stroke Width</label>
        <input
          type="range"
          min="1"
          max="20"
          value={settings.strokeWidth}
          onChange={(e) =>
            onSettingsChange({ ...settings, strokeWidth: Number(e.target.value) })
          }
          className="w-full"
        />
        <div className="text-xs text-center text-gray-600">{settings.strokeWidth}px</div>
      </div>

      {/* Font Size */}
      <div className="space-y-2 border-t pt-4">
        <label className="text-xs text-gray-600">Font Size</label>
        <input
          type="range"
          min="12"
          max="72"
          value={settings.fontSize}
          onChange={(e) =>
            onSettingsChange({ ...settings, fontSize: Number(e.target.value) })
          }
          className="w-full"
        />
        <div className="text-xs text-center text-gray-600">{settings.fontSize}px</div>
      </div>

      {/* Actions */}
      <div className="space-y-2 border-t pt-4">
        <div className="text-sm font-semibold text-gray-700">Actions</div>
        <div className="space-y-2">
          <label className="block">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImageUpload(file);
                }
              }}
              className="hidden"
            />
            <span className="flex items-center justify-center gap-2 w-full p-2 bg-gray-100 rounded hover:bg-gray-200 cursor-pointer transition-colors">
              <Upload size={16} />
              <span className="text-sm">Upload Image</span>
            </span>
          </label>

          <button
            onClick={onSave}
            className="flex items-center justify-center gap-2 w-full p-2 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
          >
            <Download size={16} />
            <span className="text-sm">Save Canvas</span>
          </button>

          <button
            onClick={onLoad}
            className="flex items-center justify-center gap-2 w-full p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
          >
            <Upload size={16} />
            <span className="text-sm">Load Canvas</span>
          </button>

          <button
            onClick={onClear}
            className="flex items-center justify-center gap-2 w-full p-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
          >
            <Trash2 size={16} />
            <span className="text-sm">Clear All</span>
          </button>
        </div>
      </div>
    </div>
  );
}
