# Gantt Chart - MS Project Style

A professional Gantt Chart application built with React, featuring MS Project-like functionality with a simple Excel-like interface.

## Features

✅ **MS Project Features:**
- WBS hierarchy with parent/child tasks
- Drag & drop task scheduling
- Resize task bars from both ends
- Progress tracking with visual progress bars
- Multiple view modes (Day, Week, Month, Quarter)
- Zoom in/out (50% - 200%)
- Collapse/expand task groups

✅ **Excel-like Editing:**
- Double-click any cell to edit
- Inline editing for all fields
- Keyboard shortcuts (Enter to save, Esc to cancel)

✅ **Data Management:**
- Save to browser (localStorage)
- **Export to Excel (.xlsx)** - Full task details with summary sheet
- **Import from Excel** - Load tasks from Excel files
- Export to JSON
- Import from JSON
- Auto-calculation of dates and durations

✅ **Professional UI:**
- Clean, modern interface
- Responsive design
- Status bar with statistics
- Color-coded task types
- Tooltips and visual feedback

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Usage

### Adding Tasks
1. Click "Add" button to create a root task
2. Click "+" button next to any task to add a subtask

### Editing Tasks
- **Double-click** any cell in the task list to edit
- **Drag** task bars to change start date
- **Resize** task bars (left/right edges) to change duration or start date

### View Controls
- Switch between Day/Week/Month/Quarter views
- Use zoom controls to adjust timeline scale
- Toggle sidebar with menu button

### Saving & Loading
- **Save**: Store data in browser (localStorage)
- **Excel Export**: Click "Excel" button to download as .xlsx file with:
  - Main sheet with all task details
  - Summary sheet with project statistics
  - Formatted columns and proper indentation
- **Excel Import**: Click "Import Excel" to load tasks from .xlsx/.xls files
- **JSON Export**: Download as JSON file for backup
- **JSON Import**: Load from JSON file

## Keyboard Shortcuts

- `Enter` - Save cell edit
- `Escape` - Cancel cell edit
- Double-click - Edit cell

## Technologies

- React 18
- Vite
- Tailwind CSS
- date-fns (Date manipulation)
- lucide-react (Icons)
- xlsx (Excel import/export)

## Project Structure

```
gantt-chart/
├── src/
│   ├── components/
│   │   └── GanttChart.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## License

MIT

## Author

Created with ❤️ for project management needs
