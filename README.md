# Infinite Canvas App

A powerful, feature-rich infinite canvas application built with Next.js, React, and Konva. Create drawings, shapes, text, and add images on an unlimited canvas with pan and zoom capabilities.

## Features

- **Infinite Canvas**: Pan and zoom freely across an unlimited workspace
- **Drawing Tools**:
  - Freehand drawing
  - Rectangle shapes
  - Circle shapes
  - Straight lines
  - Text elements
  - Image upload and placement
- **Customization**:
  - Color picker for stroke and fill colors
  - Adjustable stroke width (1-20px)
  - Adjustable font size (12-72px)
- **Canvas Management**:
  - Auto-save to local storage
  - Manual save/load functionality
  - Clear canvas option
- **Interactive Controls**:
  - Select mode for dragging elements
  - Pan mode for navigating the canvas
  - Mouse wheel zoom

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd canvas-test
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How to Use

### Tools

- **Select Tool**: Click to select and drag existing elements
- **Pan Tool**: Click and drag to move around the canvas
- **Draw Tool**: Click and drag to draw freehand lines
- **Rectangle Tool**: Click and drag to create rectangles
- **Circle Tool**: Click and drag to create circles
- **Line Tool**: Click and drag to create straight lines
- **Text Tool**: Click to add text (you'll be prompted to enter text)
- **Image Tool**: Upload and place images on the canvas

### Navigation

- **Pan**: Use the Pan tool or drag with middle mouse button
- **Zoom**: Scroll with your mouse wheel to zoom in/out
- **Auto-zoom**: Zooming centers around your mouse cursor position

### Color & Style Settings

- **Stroke Color**: Sets the outline/line color for shapes and drawings
- **Fill Color**: Sets the fill color for shapes (rectangles and circles)
- **Stroke Width**: Adjusts the thickness of lines and outlines (1-20px)
- **Font Size**: Adjusts the size of text elements (12-72px)

### Canvas Actions

- **Upload Image**: Upload an image file to place on the canvas
- **Save Canvas**: Manually save your current canvas state to local storage
- **Load Canvas**: Restore your previously saved canvas state
- **Clear All**: Remove all elements from the canvas (with confirmation)

### Auto-Save

Your canvas automatically saves to browser local storage every second, so you won't lose your work even if you accidentally close the tab.

## Technology Stack

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type-safe development
- **Konva**: Canvas rendering library
- **react-konva**: React bindings for Konva
- **react-color**: Color picker component
- **Tailwind CSS**: Styling framework
- **lucide-react**: Icon library
- **Local Storage API**: Client-side persistence

## Project Structure

```
canvas-test/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with dynamic import
│   └── globals.css         # Global styles
├── components/
│   ├── InfiniteCanvas.tsx  # Main canvas component
│   └── Toolbar.tsx         # Toolbar with tools and settings
├── lib/
│   └── storage.ts          # Local storage utilities
├── types/
│   └── canvas.ts           # TypeScript type definitions
└── README.md               # This file
```

## Browser Compatibility

Works best in modern browsers with good canvas support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Known Limitations

- Local storage has a size limit (~5-10MB depending on browser)
- Very large canvases with thousands of elements may impact performance
- Images are stored as base64 strings, which can increase storage usage

## Tips for Best Experience

1. Use the Pan tool or hold middle mouse button to navigate large canvases
2. Zoom in for detailed work, zoom out for overview
3. Use Select mode to rearrange elements
4. Save frequently if working on important projects
5. Clear old canvases to free up local storage

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
