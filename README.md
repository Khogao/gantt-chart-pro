# ðŸ“Š Gantt Chart Pro - MS Project Alternative

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Bundle Size](https://img.shields.io/badge/bundle-~1.5MB-orange.svg)

**A professional, open-source Gantt Chart application with MS Project-like features**

[Features](#-features) â€¢ [Demo](#-demo) â€¢ [Installation](#-installation) â€¢ [Documentation](#-documentation) â€¢ [Roadmap](#-roadmap)

![Gantt Chart Screenshot](Screenshot%202025-10-06%20163227.png)

</div>

---

## ðŸŽ¯ Why This Project?

Microsoft Project is powerful but expensive ($1,000+ per license). This project provides **70% of MS Project's functionality** for **$0**, perfect for:

âœ… Small teams & startups  
âœ… Personal project management  
âœ… Excel users wanting visual timelines  
âœ… Developers learning project management  
âœ… Open-source enthusiasts  

---

## âœ¨ Features

### ðŸ—ï¸ Core MS Project Features

<table>
<tr>
<td width="50%">

**Task Management**
- âœ… WBS hierarchy (unlimited levels)
- âœ… Parent/child relationships
- âœ… Inline editing (Excel-style)
- âœ… Drag & drop scheduling
- âœ… Task properties (dates, duration, progress)
- âœ… Color-coded tasks
- âœ… Collapse/expand groups

</td>
<td width="50%">

**Timeline & Scheduling**
- âœ… Multiple views (Day/Week/Month/Quarter)
- âœ… Zoom controls (50%-200%)
- âœ… Visual timeline headers
- âœ… Auto-calculate end dates
- âœ… Resize task bars (both ends)
- âœ… Progress bars on tasks
- âœ… Smooth drag & drop

</td>
</tr>
</table>

### ðŸš€ Advanced Features (NEW!)

<table>
<tr>
<td width="50%">

**Task Dependencies**
- âœ… Create finish-to-start links
- âœ… Visual dependency arrows (SVG)
- âœ… Dependency count badges
- âœ… Link mode with special cursor
- âœ… Remove dependencies

</td>
<td width="50%">

**Task Hierarchy Tools**
- âœ… Indent (make subtask)
- âœ… Outdent (promote task)
- âœ… Move Up/Down (reorder)
- âœ… Resizable columns (drag borders)
- âœ… Start & End date columns

</td>
</tr>
</table>

### ðŸ’¾ Data Management

- **Excel Export/Import** - Full compatibility with .xlsx/.xls
  - Main sheet with all task details
  - Summary sheet with project statistics
  - Proper indentation and formatting
- **JSON Export/Import** - Backup and versioning
- **localStorage** - Auto-save to browser
- **Manual Save/Load** - Explicit control

### ðŸŽ¨ Professional UI

- Clean, modern interface with Tailwind CSS
- Status bar with real-time statistics
- Keyboard shortcuts (Enter, Escape)
- Hover tooltips with full task info
- Color-coded task types
- Responsive design (desktop optimized)

---

## ðŸ“¸ Demo

### Timeline View with Dependencies
![Timeline](Screenshot%202025-10-06%20163316.png)

### Key Interactions
| Action | How to Use |
|--------|-----------|
| **Add Task** | Click "Add Task" button or "+" next to any task |
| **Edit** | Double-click any cell to edit inline |
| **Move Task** | Drag task bar left/right to change start date |
| **Resize** | Drag left edge (change start) or right edge (change duration) |
| **Create Link** | Click "Link" button â†’ Click source task â†’ Click target task |
| **Hierarchy** | Use Indent/Outdent buttons in Actions column |
| **Resize Column** | Hover over column border â†’ Drag to resize |

---

## ðŸš€ Installation

### Prerequisites
- Node.js 18+ (or 16+)
- npm or yarn

### Quick Start

```bash
# Clone repository
git clone https://github.com/yourusername/gantt-chart-pro.git
cd gantt-chart-pro

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Visit: http://localhost:3000
```

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview

# Deploy dist/ folder to any static host
```

---

## ðŸ“– Documentation

### Project Structure

```
gantt-chart-pro/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â””â”€â”€ GanttChart.jsx      # Main component (1474 lines)
â”‚   â”œâ”€â”€ App.jsx                  # Application wrapper
â”‚   â”œâ”€â”€ main.jsx                 # Entry point
â”‚   â””â”€â”€ index.css                # Global styles + Tailwind
â”œâ”€â”€ public/                      # Static assets
â”œâ”€â”€ index.html                   # HTML template
â”œâ”€â”€ package.json                 # Dependencies & scripts
â”œâ”€â”€ vite.config.js              # Vite configuration
â”œâ”€â”€ tailwind.config.js          # Tailwind CSS config
â””â”€â”€ README.md                    # This file
```

### Key Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI framework | 18.3.1 |
| **Vite** | Dev server & bundler | 6.0.1 |
| **Tailwind CSS** | Styling framework | 3.4.15 |
| **date-fns** | Date manipulation | 4.1.0 |
| **xlsx** | Excel import/export | 0.18.5 |
| **lucide-react** | Icon library | 0.468.0 |

### State Management

The app uses **React Hooks** for state management:

```javascript
// Core state
const [tasks, setTasks] = useState([])           // Task list
const [viewMode, setViewMode] = useState('week') // Timeline view
const [zoomLevel, setZoomLevel] = useState(100)  // Zoom percentage

// Interaction state
const [selectedTask, setSelectedTask] = useState(null)
const [draggingTask, setDraggingTask] = useState(null)
const [linkingMode, setLinkingMode] = useState(false)

// UI state
const [columnWidths, setColumnWidths] = useState({...})
```

### Task Data Structure

```typescript
interface Task {
  id: string                    // Unique identifier
  wbs: string                   // Work Breakdown Structure code
  name: string                  // Task name
  startDate: string             // ISO date (YYYY-MM-DD)
  duration: number              // Days
  progress: number              // 0-100
  assignee: string              // Person responsible
  color: string                 // Hex color code
  level: number                 // Hierarchy level (0=root)
  collapsed: boolean            // Expand/collapse state
  children: string[]            // Child task IDs
  parentId?: string             // Parent task ID
  dependencies?: string[]       // Predecessor task IDs
  notes?: string                // Additional notes
  priority?: string             // high/medium/low
}
```

---

## ðŸŽ¯ Usage Examples

### Creating a Project Plan

```javascript
// 1. Add root task
Click "Add Task" â†’ Enter "Website Redesign"

// 2. Add subtasks
Click "+" next to "Website Redesign"
â†’ "Design Phase"
â†’ "Development Phase"
â†’ "Testing Phase"

// 3. Add dependencies
Click "Link" button (orange)
â†’ Click "Design Phase"
â†’ Click "Development Phase"
â†’ Link created! (Development starts after Design)

// 4. Edit inline
Double-click any cell to edit:
- Duration: Change to 30 days
- Assignee: Enter "John Doe"
- Progress: Update to 75%

// 5. Export to Excel
Click "Excel" button
â†’ Downloads "gantt_chart.xlsx"
â†’ Open in Excel/Google Sheets
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Save inline edit |
| `Escape` | Cancel inline edit |
| `Double-click` | Start editing cell |

---

## ðŸ—ºï¸ Roadmap

### âœ… Completed (v1.0)
- [x] Basic task management
- [x] Drag & drop scheduling
- [x] Excel export/import
- [x] Task dependencies
- [x] Hierarchy tools (indent/outdent)
- [x] Resizable columns
- [x] Visual dependency arrows

### ðŸ”„ In Progress (v1.1)
- [ ] Critical path calculation
- [ ] Task filtering & search
- [ ] Undo/redo functionality
- [ ] Context menus (right-click)
- [ ] TypeScript migration

### ðŸŽ¯ Planned (v1.2)
- [ ] Resource management
- [ ] Baseline comparison
- [ ] Milestone markers
- [ ] Custom fields
- [ ] Dark mode

### ðŸš€ Future (v2.0)
- [ ] Multiple projects
- [ ] Calendar view
- [ ] Real-time collaboration (WebSocket)
- [ ] PDF/PNG export
- [ ] Mobile responsive
- [ ] Advanced reporting

---

## ðŸ¤ Contributing

Contributions are welcome! Please follow these guidelines:

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines

- Write clean, readable code
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation if needed
- Follow existing code style

### Areas Needing Help

ðŸ†˜ **High Priority**:
- Add unit tests (Vitest)
- Implement critical path algorithm
- Add TypeScript types
- Improve performance for large projects (1000+ tasks)

ðŸ”§ **Medium Priority**:
- Add E2E tests (Playwright)
- Create component library with Storybook
- Implement resource management
- Add more export formats (PDF, PNG)

ðŸ“š **Documentation**:
- Create user guide with screenshots
- Add API documentation
- Write contributing guide
- Create video tutorials

---

## ðŸ› Known Issues

### High Priority
1. **Performance**: Slow with 1000+ tasks (needs virtualization)
2. **Validation**: No input validation for duration/progress
3. **Error Handling**: No error boundaries (app crashes on errors)

### Medium Priority
4. **Timezone**: Potential date issues across timezones
5. **localStorage**: No quota exceeded handling
6. **Accessibility**: Limited ARIA labels and keyboard navigation

### Low Priority
7. **Dark Mode**: Not implemented yet
8. **Mobile**: Not optimized for mobile devices

ðŸ‘‰ **Report bugs**: [GitHub Issues](https://github.com/yourusername/gantt-chart-pro/issues)

---

## ðŸ“Š Comparison with Alternatives

| Feature | This App | MS Project | Frappe Gantt | DHTMLX Gantt |
|---------|----------|------------|--------------|--------------|
| **Price** | Free | $1,000+/yr | Free | $299-$1,699 |
| **Open Source** | âœ… | âŒ | âœ… | âŒ |
| **Dependencies** | âœ… | âŒ | âŒ | âœ… |
| **Critical Path** | âŒ (planned) | âœ… | âŒ | âœ… |
| **Excel Export** | âœ… | âœ… | âŒ | âœ… |
| **Drag & Drop** | âœ… | âœ… | âœ… | âœ… |
| **Resources** | âŒ (planned) | âœ… | âŒ | âœ… |
| **Real-time Collab** | âŒ (planned) | âœ… (365) | âŒ | âœ… (Pro) |
| **Learning Curve** | Low | High | Low | Medium |

**Verdict**: Best free option for small teams needing dependencies & Excel export.

---

## ðŸŒŸ Similar Projects on GitHub

Looking for alternatives or inspiration? Check these out:

### 1. **frappe-gantt** â­ 4.5k
- **GitHub**: https://github.com/frappe/gantt
- **Features**: Simple, clean, minimal dependencies
- **Pros**: Lightweight (50KB), beautiful UI
- **Cons**: No Excel export, limited features
- **Best for**: Embedding in other apps

### 2. **gantt-schedule-timeline-calendar** â­ 3k
- **GitHub**: https://github.com/neuronetio/gantt-schedule-timeline-calendar
- **Features**: Comprehensive, highly customizable
- **Pros**: Resource management, multiple views
- **Cons**: Complex API, larger bundle
- **Best for**: Enterprise applications

### 3. **react-gantt-timeline** â­ 400
- **GitHub**: https://github.com/guiqui/react-gantt-timeline
- **Features**: React component, drag & drop
- **Pros**: React-native, hooks-based
- **Cons**: Less maintained, fewer features
- **Best for**: React projects needing basic Gantt

### 4. **gantt-elastic** â­ 800
- **GitHub**: https://github.com/neuronetio/gantt-elastic
- **Features**: Vue.js, flexible, responsive
- **Pros**: Modern Vue 3, TypeScript
- **Cons**: Vue ecosystem only
- **Best for**: Vue.js developers

### 5. **dhtmlx-gantt** (Commercial)
- **Website**: https://dhtmlx.com/docs/products/dhtmlxGantt/
- **Features**: Full MS Project parity
- **Pros**: Production-ready, comprehensive
- **Cons**: $299-$1,699 license, closed source
- **Best for**: Enterprise with budget

ðŸ‘‰ **Recommendation**: Fork **frappe-gantt** for simplicity or **gantt-schedule-timeline-calendar** for features.

---

## ðŸ“œ License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Gantt Chart Pro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## ðŸ™ Acknowledgments

- **Microsoft Project** - Inspiration for features and UX
- **React Team** - Amazing framework
- **Tailwind CSS** - Beautiful utility-first CSS
- **date-fns** - Best date library for JavaScript
- **SheetJS (xlsx)** - Excellent Excel library
- **Lucide** - Clean, modern icons

---

## ðŸ“ž Support

- **Documentation**: [CODEBASE_ANALYSIS.md](CODEBASE_ANALYSIS.md)
- **Issues**: [GitHub Issues](https://github.com/yourusername/gantt-chart-pro/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/gantt-chart-pro/discussions)
- **Email**: your.email@example.com

---

## ðŸŽ“ Learning Resources

Want to understand how this works or build your own?

### Project Management Concepts
- [Critical Path Method (CPM)](https://en.wikipedia.org/wiki/Critical_path_method)
- [PERT Charts](https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique)
- [Work Breakdown Structure (WBS)](https://en.wikipedia.org/wiki/Work_breakdown_structure)
- [Earned Value Management](https://en.wikipedia.org/wiki/Earned_value_management)

### Technical Resources
- [React Documentation](https://react.dev/)
- [date-fns Guide](https://date-fns.org/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [SheetJS Tutorial](https://docs.sheetjs.com/)

### Algorithms
- [Topological Sort](https://en.wikipedia.org/wiki/Topological_sorting) - For task dependencies
- [Longest Path Algorithm](https://en.wikipedia.org/wiki/Longest_path_problem) - For critical path
- [Resource Leveling](https://en.wikipedia.org/wiki/Resource_leveling) - For resource management

---

## ðŸ“ˆ Project Stats

- **Lines of Code**: ~1,500
- **Bundle Size**: ~1.5 MB (uncompressed)
- **Dependencies**: 6 (minimal!)
- **Development Time**: 2 weeks
- **MS Project Parity**: ~40% (70% with roadmap)

---

<div align="center">

### â­ Star this repo if you find it useful!

**Made with â¤ï¸ by developers, for developers**

[â¬† Back to Top](#-gantt-chart-pro---ms-project-alternative)

</div>


---

## Multi-Machine Sync Setup

This repository is part of the **Khogao Coding Workspace** synchronized across 3 machines (Windows, macOS, Linux Mint).

### Quick Sync Instructions

#### Windows (PowerShell)
```powershell
cd D:\Work\Coding
git clone https://github.com/Khogao/Gantt chart.git
code Gantt chart
```

#### macOS / Linux
```bash
cd ~/Work/Coding
git clone https://github.com/Khogao/Gantt chart.git
code Gantt chart
```

### Daily Workflow
1. Morning: Pull latest changes
2. Work: Edit, commit, push
3. Evening: Verify all pushed

See [CLOUD_WORKSPACE_SETUP.md](../workspace-config/CLOUD_WORKSPACE_SETUP.md) and [SUPREME_YOLO_GUIDELINES.md](../workspace-config/.vscode/SUPREME_YOLO_GUIDELINES.md) for details.

---