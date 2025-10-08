import React, { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Save, Download, Upload, ChevronDown, ChevronRight, Maximize2, Minimize2, Menu, X as XIcon, FileSpreadsheet, Link2, Indent, Outdent, MoveUp, MoveDown } from 'lucide-react';
import { format, addDays, differenceInDays, startOfWeek, addWeeks, addMonths, addQuarters } from 'date-fns';
import * as XLSX from 'xlsx';

const GanttChart = () => {
  const [viewMode, setViewMode] = useState('week'); // 'day', 'week', 'month', 'quarter'
  const [zoomLevel, setZoomLevel] = useState(100);
  const [columnWidths, setColumnWidths] = useState({
    wbs: 60,
    name: 280,
    start: 100,
    end: 100,
    duration: 80,
    progress: 80,
    assignee: 120,
    actions: 100
  });
  const [resizingColumn, setResizingColumn] = useState(null);
  const [resizeStartX, setResizeStartX] = useState(0);
  const [tasks, setTasks] = useState([
    { 
      id: '1', 
      wbs: '1',
      name: 'TỔNG TIẾN ĐỘ DỰ ÁN GIA LONG', 
      startDate: '2026-01-05',
      duration: 975,
      progress: 15,
      assignee: 'Ban QLDA',
      color: '#ef4444',
      level: 0,
      collapsed: false,
      children: ['1.1', '1.2', '1.3'],
      notes: 'Dự án trọng điểm',
      priority: 'high',
      dependencies: []
    },
    { 
      id: '1.1', 
      wbs: '1.1',
      name: 'Công tác chuẩn bị', 
      startDate: '2026-01-05',
      duration: 65,
      progress: 85,
      assignee: 'Phòng KT',
      color: '#3b82f6',
      level: 1,
      collapsed: false,
      children: ['1.1.1', '1.1.2'],
      parentId: '1',
      notes: 'Giai đoạn chuẩn bị ban đầu',
      dependencies: []
    },
    { 
      id: '1.1.1', 
      wbs: '1.1.1',
      name: 'Xin thông tin QH và quy mô', 
      startDate: '2026-01-05',
      duration: 20,
      progress: 100,
      assignee: 'Phòng HC',
      color: '#10b981',
      level: 2,
      collapsed: false,
      children: [],
      parentId: '1.1',
      notes: 'Hoàn thành',
      dependencies: []
    },
    { 
      id: '1.1.2', 
      wbs: '1.1.2',
      name: 'Xin chủ trương đầu tư', 
      startDate: '2026-01-26',
      duration: 45,
      progress: 70,
      assignee: 'Ban QLDA',
      color: '#3b82f6',
      level: 2,
      collapsed: false,
      children: [],
      parentId: '1.1',
      notes: 'Đang chờ phê duyệt',
      dependencies: ['1.1.1']
    },
    { 
      id: '1.2', 
      wbs: '1.2',
      name: 'Giai đoạn chuẩn bị đầu tư', 
      startDate: '2026-03-12',
      duration: 190,
      progress: 30,
      assignee: 'Phòng ĐT',
      color: '#3b82f6',
      level: 1,
      collapsed: false,
      children: ['1.2.1', '1.2.2'],
      parentId: '1',
      notes: '',
      dependencies: ['1.1']
    },
    { 
      id: '1.2.1', 
      wbs: '1.2.1',
      name: 'Thẩm định phương án kiến trúc', 
      startDate: '2026-03-12',
      duration: 90,
      progress: 45,
      assignee: 'Tư vấn TK',
      color: '#3b82f6',
      level: 2,
      collapsed: false,
      children: [],
      parentId: '1.2',
      notes: '',
      dependencies: []
    },
    { 
      id: '1.2.2', 
      wbs: '1.2.2',
      name: 'Công nhận chủ đầu tư', 
      startDate: '2026-06-10',
      duration: 100,
      progress: 15,
      assignee: 'Ban QLDA',
      color: '#3b82f6',
      level: 2,
      collapsed: false,
      children: [],
      parentId: '1.2',
      notes: '',
      dependencies: ['1.2.1']
    },
    { 
      id: '1.3', 
      wbs: '1.3',
      name: 'Giai đoạn thi công', 
      startDate: '2026-09-18',
      duration: 630,
      progress: 0,
      assignee: 'Nhà thầu XD',
      color: '#f59e0b',
      level: 1,
      collapsed: false,
      children: [],
      parentId: '1',
      notes: 'Giai đoạn chính',
      dependencies: ['1.2']
    },
  ]);

  const [selectedTask, setSelectedTask] = useState(null);
  const [draggingTask, setDraggingTask] = useState(null);
  const [resizingTask, setResizingTask] = useState(null);
  const [dragStart, setDragStart] = useState({ x: 0, startDate: null });
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [linkingMode, setLinkingMode] = useState(false);
  const [linkSource, setLinkSource] = useState(null);
  const [showLinkLines, setShowLinkLines] = useState(true);
  const chartRef = useRef(null);
  const tableRef = useRef(null);

  const projectStartDate = new Date(2026, 0, 5); // Jan 5, 2026
  const totalDays = 365 * 2; // 2 years

  // Generate timeline based on view mode
  const getTimelineHeaders = () => {
    const headers = [];
    const startDate = projectStartDate;

    switch(viewMode) {
      case 'day':
        for (let i = 0; i < totalDays; i++) {
          const date = addDays(startDate, i);
          headers.push({
            label: format(date, 'd'),
            sublabel: format(date, 'MMM'),
            date: date,
            index: i
          });
        }
        break;
      case 'week':
        const weekCount = Math.ceil(totalDays / 7);
        for (let i = 0; i < weekCount; i++) {
          const date = addWeeks(startDate, i);
          headers.push({
            label: `W${i + 1}`,
            sublabel: format(date, 'MMM d'),
            date: date,
            index: i
          });
        }
        break;
      case 'month':
        for (let i = 0; i < 24; i++) {
          const date = addMonths(startDate, i);
          headers.push({
            label: format(date, 'MMM'),
            sublabel: format(date, 'yyyy'),
            date: date,
            index: i
          });
        }
        break;
      case 'quarter':
        for (let i = 0; i < 8; i++) {
          const date = addQuarters(startDate, i);
          const quarter = Math.floor(date.getMonth() / 3) + 1;
          headers.push({
            label: `Q${quarter}`,
            sublabel: format(date, 'yyyy'),
            date: date,
            index: i
          });
        }
        break;
    }
    return headers;
  };

  const timelineHeaders = getTimelineHeaders();
  const cellWidth = viewMode === 'day' ? 40 : viewMode === 'week' ? 60 : viewMode === 'month' ? 80 : 100;
  const scaledCellWidth = (cellWidth * zoomLevel) / 100;

  // Calculate end date from start date and duration
  const calculateEndDate = (startDate, duration) => {
    return format(addDays(new Date(startDate), duration), 'yyyy-MM-dd');
  };

  // Calculate position in timeline
  const getTaskPosition = (task) => {
    const taskStart = new Date(task.startDate);
    const diffDays = differenceInDays(taskStart, projectStartDate);

    let startUnit, widthUnits;
    switch(viewMode) {
      case 'day':
        startUnit = diffDays;
        widthUnits = task.duration;
        break;
      case 'week':
        startUnit = Math.floor(diffDays / 7);
        widthUnits = Math.ceil(task.duration / 7);
        break;
      case 'month':
        startUnit = Math.floor(diffDays / 30);
        widthUnits = Math.ceil(task.duration / 30);
        break;
      case 'quarter':
        startUnit = Math.floor(diffDays / 90);
        widthUnits = Math.ceil(task.duration / 90);
        break;
    }

    return {
      left: startUnit * scaledCellWidth + 4,
      width: Math.max(widthUnits * scaledCellWidth - 8, 20)
    };
  };

  // Convert pixels to days based on view mode
  const pixelsToDays = (pixels) => {
    const units = pixels / scaledCellWidth;
    switch(viewMode) {
      case 'day': return Math.round(units);
      case 'week': return Math.round(units * 7);
      case 'month': return Math.round(units * 30);
      case 'quarter': return Math.round(units * 90);
      default: return 0;
    }
  };

  // Handle drag start
  const handleDragStart = (e, task) => {
    if (task.children?.length > 0) return;
    e.stopPropagation();
    setDraggingTask(task.id);
    setDragStart({ x: e.clientX, startDate: task.startDate });
  };

  // Handle drag
  const handleDrag = (e) => {
    if (!draggingTask) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaDays = pixelsToDays(deltaX);
    
    const newStartDate = addDays(new Date(dragStart.startDate), deltaDays);

    setTasks(tasks.map(t => 
      t.id === draggingTask 
        ? { ...t, startDate: format(newStartDate, 'yyyy-MM-dd') }
        : t
    ));
  };

  // Handle resize start
  const handleResizeStart = (e, task, side) => {
    if (task.children?.length > 0) return;
    e.stopPropagation();
    setResizingTask({ id: task.id, side });
    setDragStart({ 
      x: e.clientX, 
      startDate: task.startDate,
      duration: task.duration 
    });
  };

  // Handle resize
  const handleResize = (e) => {
    if (!resizingTask) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaDays = pixelsToDays(deltaX);

    setTasks(tasks.map(t => {
      if (t.id === resizingTask.id) {
        if (resizingTask.side === 'left') {
          const newStartDate = addDays(new Date(dragStart.startDate), deltaDays);
          const newDuration = Math.max(1, dragStart.duration - deltaDays);
          return { ...t, startDate: format(newStartDate, 'yyyy-MM-dd'), duration: newDuration };
        } else {
          const newDuration = Math.max(1, dragStart.duration + deltaDays);
          return { ...t, duration: newDuration };
        }
      }
      return t;
    }));
  };

  // Mouse event listeners
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (draggingTask) handleDrag(e);
      else if (resizingTask) handleResize(e);
    };

    const handleMouseUp = () => {
      setDraggingTask(null);
      setResizingTask(null);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingTask, resizingTask, dragStart, tasks]);

  // Toggle collapse
  const toggleCollapse = (taskId) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, collapsed: !t.collapsed } : t
    ));
  };

  // Check if task is visible
  const isTaskVisible = (task) => {
    if (!task.parentId) return true;
    const parent = tasks.find(t => t.id === task.parentId);
    if (!parent) return true;
    if (parent.collapsed) return false;
    return isTaskVisible(parent);
  };

  // Add new task
  const addTask = (parentId = null) => {
    const newId = Date.now().toString();
    const parent = parentId ? tasks.find(t => t.id === parentId) : null;
    const level = parent ? parent.level + 1 : 0;
    
    const newTask = {
      id: newId,
      wbs: newId,
      name: 'New Task',
      startDate: format(new Date(), 'yyyy-MM-dd'),
      duration: 5,
      progress: 0,
      assignee: '',
      color: '#3b82f6',
      level: level,
      collapsed: false,
      children: [],
      parentId: parentId,
      notes: '',
      dependencies: []
    };

    const updatedTasks = [...tasks, newTask];
    
    if (parent) {
      const parentIndex = updatedTasks.findIndex(t => t.id === parentId);
      updatedTasks[parentIndex] = {
        ...updatedTasks[parentIndex],
        children: [...(updatedTasks[parentIndex].children || []), newId]
      };
    }
    
    setTasks(updatedTasks);
    setShowAddForm(false);
  };

  // Delete task
  const deleteTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    if (window.confirm(`Xóa "${task.name}" và tất cả subtasks?`)) {
      const deleteRecursive = (id, taskList) => {
        const t = taskList.find(task => task.id === id);
        let idsToDelete = [id];
        
        if (t?.children) {
          t.children.forEach(childId => {
            idsToDelete = [...idsToDelete, ...deleteRecursive(childId, taskList)];
          });
        }
        
        return idsToDelete;
      };

      const idsToDelete = deleteRecursive(taskId, tasks);
      setTasks(tasks.filter(t => !idsToDelete.includes(t.id)));
    }
  };

  // Update task inline
  const updateTaskField = (taskId, field, value) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, [field]: value } : t
    ));
  };

  // Indent task (make it a child of previous task)
  const indentTask = (taskId) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex <= 0) return; // Can't indent first task
    
    const task = tasks[taskIndex];
    const previousTask = tasks[taskIndex - 1];
    
    // Don't indent if already at max level or previous is collapsed
    if (task.level >= 5) return;
    
    const updatedTasks = [...tasks];
    updatedTasks[taskIndex] = {
      ...task,
      level: task.level + 1,
      parentId: previousTask.id
    };
    
    // Update previous task to be a parent
    updatedTasks[taskIndex - 1] = {
      ...previousTask,
      children: [...(previousTask.children || []), taskId]
    };
    
    setTasks(updatedTasks);
  };

  // Outdent task (move it up one level)
  const outdentTask = (taskId) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    const task = tasks[taskIndex];
    
    if (task.level === 0) return; // Already at top level
    
    const parent = tasks.find(t => t.id === task.parentId);
    
    const updatedTasks = [...tasks];
    updatedTasks[taskIndex] = {
      ...task,
      level: task.level - 1,
      parentId: parent?.parentId || null
    };
    
    // Remove from old parent's children
    if (parent) {
      const parentIndex = tasks.findIndex(t => t.id === parent.id);
      updatedTasks[parentIndex] = {
        ...parent,
        children: parent.children.filter(id => id !== taskId)
      };
    }
    
    setTasks(updatedTasks);
  };

  // Move task up
  const moveTaskUp = (taskId) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex <= 0) return;
    
    const updatedTasks = [...tasks];
    [updatedTasks[taskIndex], updatedTasks[taskIndex - 1]] = 
    [updatedTasks[taskIndex - 1], updatedTasks[taskIndex]];
    
    setTasks(updatedTasks);
  };

  // Move task down
  const moveTaskDown = (taskId) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex >= tasks.length - 1) return;
    
    const updatedTasks = [...tasks];
    [updatedTasks[taskIndex], updatedTasks[taskIndex + 1]] = 
    [updatedTasks[taskIndex + 1], updatedTasks[taskIndex]];
    
    setTasks(updatedTasks);
  };

  // Get previous task at same level
  const getPreviousTask = (taskId) => {
    const flatTasks = flattenTasks(tasks);
    const currentIndex = flatTasks.findIndex(t => t.id === taskId);
    if (currentIndex <= 0) return null;
    return flatTasks[currentIndex - 1];
  };

  // Link tasks (create dependency)
  const linkTasks = (sourceId, targetId) => {
    if (sourceId === targetId) return;
    
    const targetTask = tasks.find(t => t.id === targetId);
    if (!targetTask) return;
    
    // Check if link already exists
    if (targetTask.dependencies?.includes(sourceId)) {
      alert('Link already exists!');
      return;
    }
    
    // Add dependency
    setTasks(tasks.map(t => 
      t.id === targetId 
        ? { ...t, dependencies: [...(t.dependencies || []), sourceId] }
        : t
    ));
    
    setLinkingMode(false);
    setLinkSource(null);
  };

  // Remove link
  const removeLink = (targetId, sourceId) => {
    setTasks(tasks.map(t => 
      t.id === targetId 
        ? { ...t, dependencies: (t.dependencies || []).filter(id => id !== sourceId) }
        : t
    ));
  };

  // Handle column resize
  const handleColumnResizeStart = (e, column) => {
    e.preventDefault();
    setResizingColumn(column);
    setResizeStartX(e.clientX);
  };

  const handleColumnResize = (e) => {
    if (!resizingColumn) return;
    
    const deltaX = e.clientX - resizeStartX;
    setColumnWidths(prev => ({
      ...prev,
      [resizingColumn]: Math.max(40, prev[resizingColumn] + deltaX)
    }));
    setResizeStartX(e.clientX);
  };

  const handleColumnResizeEnd = () => {
    setResizingColumn(null);
  };

  // Add resize listeners
  useEffect(() => {
    if (resizingColumn) {
      document.addEventListener('mousemove', handleColumnResize);
      document.addEventListener('mouseup', handleColumnResizeEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleColumnResize);
        document.removeEventListener('mouseup', handleColumnResizeEnd);
      };
    }
  }, [resizingColumn, resizeStartX]);

  // Start editing cell
  const startEditingCell = (taskId, field, currentValue) => {
    setEditingCell({ taskId, field });
    setEditValue(currentValue);
  };

  // Save cell edit
  const saveCellEdit = () => {
    if (editingCell) {
      updateTaskField(editingCell.taskId, editingCell.field, editValue);
      setEditingCell(null);
      setEditValue('');
    }
  };

  // Cancel cell edit
  const cancelCellEdit = () => {
    setEditingCell(null);
    setEditValue('');
  };

  // Handle key down in cell
  const handleCellKeyDown = (e) => {
    if (e.key === 'Enter') {
      saveCellEdit();
    } else if (e.key === 'Escape') {
      cancelCellEdit();
    }
  };

  // Export to JSON
  const exportData = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gantt_chart_${format(new Date(), 'yyyyMMdd_HHmmss')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Import from JSON
  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          setTasks(data);
          alert('Import thành công!');
        } catch (err) {
          alert('File JSON không hợp lệ');
        }
      };
      reader.readAsText(file);
    }
  };

  // Export to Excel
  const exportToExcel = () => {
    // Prepare data for Excel
    const excelData = visibleTasks.map(task => {
      const endDate = calculateEndDate(task.startDate, task.duration);
      return {
        'WBS': task.wbs,
        'Task Name': '  '.repeat(task.level) + task.name,
        'Start Date': task.startDate,
        'End Date': endDate,
        'Duration (days)': task.duration,
        'Progress (%)': task.progress,
        'Assignee': task.assignee || '',
        'Notes': task.notes || '',
        'Color': task.color,
      };
    });

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(excelData);

    // Set column widths
    ws['!cols'] = [
      { wch: 8 },   // WBS
      { wch: 40 },  // Task Name
      { wch: 12 },  // Start Date
      { wch: 12 },  // End Date
      { wch: 15 },  // Duration
      { wch: 12 },  // Progress
      { wch: 20 },  // Assignee
      { wch: 30 },  // Notes
      { wch: 10 },  // Color
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Gantt Chart');

    // Create a summary sheet
    const summary = [
      { 'Metric': 'Total Tasks', 'Value': tasks.length },
      { 'Metric': 'Visible Tasks', 'Value': visibleTasks.length },
      { 'Metric': 'Completed Tasks', 'Value': tasks.filter(t => t.progress === 100).length },
      { 'Metric': 'In Progress Tasks', 'Value': tasks.filter(t => t.progress > 0 && t.progress < 100).length },
      { 'Metric': 'Not Started Tasks', 'Value': tasks.filter(t => t.progress === 0).length },
      { 'Metric': 'Export Date', 'Value': format(new Date(), 'yyyy-MM-dd HH:mm:ss') },
    ];
    const wsSummary = XLSX.utils.json_to_sheet(summary);
    wsSummary['!cols'] = [{ wch: 20 }, { wch: 30 }];
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

    // Generate Excel file
    const fileName = `Gantt_Chart_${format(new Date(), 'yyyyMMdd_HHmmss')}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  // Import from Excel
  const importFromExcel = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          
          // Read first sheet
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet);
          
          // Convert Excel data to task format
          const importedTasks = jsonData.map((row, index) => {
            // Count leading spaces to determine level
            const taskName = row['Task Name'] || '';
            const level = Math.floor((taskName.length - taskName.trimStart().length) / 2);
            
            return {
              id: `imported_${Date.now()}_${index}`,
              wbs: row['WBS'] || `${index + 1}`,
              name: taskName.trim(),
              startDate: row['Start Date'] || format(new Date(), 'yyyy-MM-dd'),
              duration: row['Duration (days)'] || 5,
              progress: row['Progress (%)'] || 0,
              assignee: row['Assignee'] || '',
              color: row['Color'] || '#3b82f6',
              level: level,
              collapsed: false,
              children: [],
              parentId: null,
              notes: row['Notes'] || '',
              dependencies: []
            };
          });
          
          setTasks(importedTasks);
          alert(`Đã import ${importedTasks.length} tasks từ Excel!`);
        } catch (err) {
          console.error(err);
          alert('Không thể đọc file Excel. Vui lòng kiểm tra định dạng file.');
        }
      };
      reader.readAsArrayBuffer(file);
    }
  };

  // Save to localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem('ganttChartTasks', JSON.stringify(tasks));
    alert('Đã lưu vào trình duyệt!');
  };

  // Load from localStorage
  const loadFromLocalStorage = () => {
    const saved = localStorage.getItem('ganttChartTasks');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setTasks(data);
        alert('Đã tải dữ liệu!');
      } catch (err) {
        alert('Không thể tải dữ liệu');
      }
    } else {
      alert('Không có dữ liệu đã lưu');
    }
  };

  const visibleTasks = tasks.filter(isTaskVisible);

  return (
    <div className="w-full h-screen bg-gray-50 flex flex-col">
      {/* Toolbar */}
      <div className="bg-white border-b p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 hover:bg-gray-100 rounded"
              title="Toggle sidebar"
            >
              {showSidebar ? <XIcon size={20} /> : <Menu size={20} />}
            </button>
            <h1 className="text-lg font-bold text-blue-700">Gantt Chart Pro</h1>
          </div>
          
          <div className="flex gap-2 items-center">
            {/* View Mode */}
            <div className="flex gap-1 bg-gray-100 rounded p-1">
              {['day', 'week', 'month', 'quarter'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-2 py-1 rounded text-xs capitalize ${
                    viewMode === mode 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* Zoom */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                title="Zoom out"
              >
                <Minimize2 size={16} />
              </button>
              <span className="text-xs w-10 text-center">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                title="Zoom in"
              >
                <Maximize2 size={16} />
              </button>
            </div>

            {/* Actions */}
            <button
              onClick={() => addTask()}
              className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
              title="Add new task"
            >
              <Plus size={16} /> Add
            </button>

            <button
              onClick={() => {
                setLinkingMode(!linkingMode);
                setLinkSource(null);
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm ${
                linkingMode 
                  ? 'bg-orange-600 text-white hover:bg-orange-700' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
              title="Link tasks (click source then target)"
            >
              <Link2 size={16} /> {linkingMode ? 'Linking...' : 'Link'}
            </button>

            <button
              onClick={saveToLocalStorage}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              title="Save to browser"
            >
              <Save size={16} /> Save
            </button>

            <button
              onClick={exportToExcel}
              className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
              title="Export to Excel"
            >
              <FileSpreadsheet size={16} /> Excel
            </button>

            <button
              onClick={exportData}
              className="flex items-center gap-1 px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm"
              title="Export to JSON"
            >
              <Download size={16} /> JSON
            </button>

            <div className="flex gap-1">
              <label className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer text-sm"
                title="Import from Excel">
                <FileSpreadsheet size={16} /> Import Excel
                <input type="file" accept=".xlsx,.xls" onChange={importFromExcel} className="hidden" />
              </label>
              
              <label className="flex items-center gap-1 px-3 py-1.5 bg-gray-600 text-white rounded hover:bg-gray-700 cursor-pointer text-sm"
                title="Import from JSON">
                <Upload size={16} /> Import JSON
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Task List Panel */}
        {showSidebar && (
          <div className="bg-white border-r overflow-auto" style={{ width: '50%' }} ref={tableRef}>
            <div className="sticky top-0 bg-gray-100 border-b z-20">
              <div className="flex text-xs font-semibold relative">
                {/* WBS Column */}
                <div 
                  className="p-2 border-r relative group"
                  style={{ width: `${columnWidths.wbs}px` }}
                >
                  WBS
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'wbs')}
                  />
                </div>
                
                {/* Task Name Column */}
                <div 
                  className="p-2 border-r relative group"
                  style={{ width: `${columnWidths.name}px` }}
                >
                  Task Name
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'name')}
                  />
                </div>
                
                {/* Start Date Column */}
                <div 
                  className="p-2 border-r text-center relative group"
                  style={{ width: `${columnWidths.start}px` }}
                >
                  Start
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'start')}
                  />
                </div>
                
                {/* End Date Column */}
                <div 
                  className="p-2 border-r text-center relative group"
                  style={{ width: `${columnWidths.end}px` }}
                >
                  End
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'end')}
                  />
                </div>
                
                {/* Duration Column */}
                <div 
                  className="p-2 border-r text-center relative group"
                  style={{ width: `${columnWidths.duration}px` }}
                >
                  Duration
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'duration')}
                  />
                </div>
                
                {/* Progress Column */}
                <div 
                  className="p-2 border-r text-center relative group"
                  style={{ width: `${columnWidths.progress}px` }}
                >
                  Progress
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'progress')}
                  />
                </div>
                
                {/* Assignee Column */}
                <div 
                  className="p-2 border-r relative group"
                  style={{ width: `${columnWidths.assignee}px` }}
                >
                  Assignee
                  <div
                    className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group-hover:bg-blue-300"
                    onMouseDown={(e) => handleColumnResizeStart(e, 'assignee')}
                  />
                </div>
                
                {/* Actions Column */}
                <div 
                  className="p-2 text-center"
                  style={{ width: `${columnWidths.actions}px` }}
                >
                  Actions
                </div>
              </div>
            </div>

            {visibleTasks.map(task => {
              const endDate = calculateEndDate(task.startDate, task.duration);
              const isLinkingSource = linkingMode && linkSource === task.id;
              const isSelected = selectedTask?.id === task.id;
              
              return (
              <div
                key={task.id}
                className={`flex text-sm border-b hover:bg-blue-50 ${
                  selectedTask?.id === task.id ? 'bg-blue-100' : ''
                } ${isLinkingSource ? 'ring-2 ring-orange-500' : ''} ${
                  linkingMode ? 'cursor-crosshair' : ''
                }`}
                onClick={() => {
                  if (linkingMode) {
                    if (!linkSource) {
                      setLinkSource(task.id);
                    } else if (linkSource !== task.id) {
                      linkTasks(linkSource, task.id);
                    }
                  } else {
                    setSelectedTask(task);
                  }
                }}
              >
                <div 
                  className="p-2 border-r text-xs"
                  style={{ width: `${columnWidths.wbs}px` }}
                >
                  {task.wbs}
                </div>
                
                <div 
                  className="p-2 border-r flex items-center gap-1"
                  style={{ width: `${columnWidths.name}px` }}
                >
                  <span style={{ marginLeft: `${task.level * 12}px` }}>
                    {task.children?.length > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCollapse(task.id);
                        }}
                        className="mr-1 hover:bg-gray-200 rounded"
                      >
                        {task.collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                      </button>
                    )}
                  </span>
                  {editingCell?.taskId === task.id && editingCell?.field === 'name' ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleCellKeyDown}
                      onBlur={saveCellEdit}
                      className="flex-1 bg-white border px-1 py-0.5 text-xs outline-none"
                      autoFocus
                    />
                  ) : (
                    <span
                      className={`flex-1 cursor-text ${task.level === 0 ? 'font-bold' : ''}`}
                      onDoubleClick={() => startEditingCell(task.id, 'name', task.name)}
                    >
                      {task.name}
                    </span>
                  )}
                </div>

                {/* Start Date Column */}
                <div 
                  className="p-2 border-r text-center text-xs"
                  style={{ width: `${columnWidths.start}px` }}
                >
                  {editingCell?.taskId === task.id && editingCell?.field === 'startDate' ? (
                    <input
                      type="date"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleCellKeyDown}
                      onBlur={saveCellEdit}
                      className="w-full bg-white border px-1 py-0.5 text-xs outline-none"
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="cursor-text"
                      onDoubleClick={() => startEditingCell(task.id, 'startDate', task.startDate)}
                    >
                      {task.startDate}
                    </span>
                  )}
                </div>

                {/* End Date Column */}
                <div 
                  className="p-2 border-r text-center text-xs"
                  style={{ width: `${columnWidths.end}px` }}
                >
                  <span>{endDate}</span>
                </div>

                <div 
                  className="p-2 border-r text-center text-xs"
                  style={{ width: `${columnWidths.duration}px` }}
                >
                  {editingCell?.taskId === task.id && editingCell?.field === 'duration' ? (
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleCellKeyDown}
                      onBlur={saveCellEdit}
                      className="w-full bg-white border px-1 py-0.5 text-center text-xs outline-none"
                      autoFocus
                    />
                  ) : (
                    <span onDoubleClick={() => startEditingCell(task.id, 'duration', task.duration)}>
                      {task.duration}d
                    </span>
                  )}
                </div>

                <div 
                  className="p-2 border-r"
                  style={{ width: `${columnWidths.progress}px` }}
                >
                  <div className="flex items-center gap-1 justify-center">
                    {editingCell?.taskId === task.id && editingCell?.field === 'progress' ? (
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(Math.min(100, Math.max(0, e.target.value)))}
                        onKeyDown={handleCellKeyDown}
                        onBlur={saveCellEdit}
                        className="w-12 bg-white border px-1 py-0.5 text-center text-xs outline-none"
                        min="0"
                        max="100"
                        autoFocus
                      />
                    ) : (
                      <span 
                        className="text-xs cursor-text"
                        onDoubleClick={() => startEditingCell(task.id, 'progress', task.progress)}
                      >
                        {task.progress}%
                      </span>
                    )}
                  </div>
                </div>

                <div 
                  className="p-2 border-r text-xs"
                  style={{ width: `${columnWidths.assignee}px` }}
                >
                  {editingCell?.taskId === task.id && editingCell?.field === 'assignee' ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleCellKeyDown}
                      onBlur={saveCellEdit}
                      className="w-full bg-white border px-1 py-0.5 text-xs outline-none"
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="cursor-text truncate block"
                      onDoubleClick={() => startEditingCell(task.id, 'assignee', task.assignee)}
                    >
                      {task.assignee || '-'}
                    </span>
                  )}
                </div>

                <div 
                  className="p-2 flex gap-1 justify-center items-center flex-wrap"
                  style={{ width: `${columnWidths.actions}px` }}
                >
                  {/* Add subtask */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addTask(task.id);
                    }}
                    className="text-green-600 hover:text-green-800 p-0.5 rounded hover:bg-green-50"
                    title="Add subtask"
                  >
                    <Plus size={12} />
                  </button>
                  
                  {/* Indent */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      indentTask(task.id);
                    }}
                    className="text-blue-600 hover:text-blue-800 p-0.5 rounded hover:bg-blue-50"
                    title="Indent (make child)"
                    disabled={task.level === 0 && !getPreviousTask(task.id)}
                  >
                    <Indent size={12} />
                  </button>
                  
                  {/* Outdent */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      outdentTask(task.id);
                    }}
                    className="text-blue-600 hover:text-blue-800 p-0.5 rounded hover:bg-blue-50"
                    title="Outdent (promote)"
                    disabled={task.level === 0}
                  >
                    <Outdent size={12} />
                  </button>
                  
                  {/* Move Up */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveTaskUp(task.id);
                    }}
                    className="text-purple-600 hover:text-purple-800 p-0.5 rounded hover:bg-purple-50"
                    title="Move up"
                  >
                    <MoveUp size={12} />
                  </button>
                  
                  {/* Move Down */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveTaskDown(task.id);
                    }}
                    className="text-purple-600 hover:text-purple-800 p-0.5 rounded hover:bg-purple-50"
                    title="Move down"
                  >
                    <MoveDown size={12} />
                  </button>
                  
                  {/* Delete */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTask(task.id);
                    }}
                    className="text-red-600 hover:text-red-800 p-0.5 rounded hover:bg-red-50"
                    title="Delete task"
                  >
                    <Trash2 size={12} />
                  </button>
                  
                  {/* Dependency indicator */}
                  {task.dependencies && task.dependencies.length > 0 && (
                    <span className="text-xs bg-orange-100 text-orange-700 px-1 rounded">
                      {task.dependencies.length}
                    </span>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        )}

        {/* Timeline Chart */}
        <div className="flex-1 overflow-auto no-select" ref={chartRef}>
          <div style={{ minWidth: `${timelineHeaders.length * scaledCellWidth}px` }}>
            {/* Timeline Header */}
            <div className="sticky top-0 bg-gray-100 border-b z-10">
              <div className="flex">
                {timelineHeaders.map((header, idx) => (
                  <div
                    key={idx}
                    style={{ width: `${scaledCellWidth}px` }}
                    className="border-r text-center p-1"
                  >
                    <div className="text-xs font-semibold">{header.label}</div>
                    <div className="text-xs text-gray-500">{header.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task Bars */}
            <div className="relative">
              {visibleTasks.map((task) => {
                const position = getTaskPosition(task);
                const isDragging = draggingTask === task.id;
                const isResizing = resizingTask?.id === task.id;
                const endDate = calculateEndDate(task.startDate, task.duration);
                const isParent = task.children?.length > 0;

                return (
                  <div
                    key={task.id}
                    className="relative border-b"
                    style={{ height: '44px' }}
                  >
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex">
                      {timelineHeaders.map((_, idx) => (
                        <div
                          key={idx}
                          style={{ width: `${scaledCellWidth}px` }}
                          className="border-r border-gray-200"
                        />
                      ))}
                    </div>

                    {/* Task Bar */}
                    {!isParent && (
                      <div
                        className={`absolute top-1/2 -translate-y-1/2 rounded shadow-sm cursor-move group ${
                          isDragging || isResizing ? 'shadow-lg z-20 scale-105' : 'z-10'
                        }`}
                        style={{
                          left: `${position.left}px`,
                          width: `${position.width}px`,
                          height: '26px',
                          backgroundColor: task.color,
                          cursor: isDragging ? 'grabbing' : 'grab',
                          transition: isDragging || isResizing ? 'none' : 'all 0.2s',
                        }}
                        onMouseDown={(e) => handleDragStart(e, task)}
                        title={`${task.name}\n${task.startDate} to ${endDate}\n${task.duration} days\n${task.progress}% complete`}
                      >
                        {/* Progress Bar */}
                        {task.progress > 0 && (
                          <div
                            className="h-full rounded-l"
                            style={{
                              width: `${task.progress}%`,
                              backgroundColor: 'rgba(0, 0, 0, 0.2)',
                            }}
                          />
                        )}

                        {/* Task Label */}
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-white font-medium pointer-events-none px-2 truncate">
                          {task.name}
                        </div>

                        {/* Resize Handles */}
                        <div
                          className="absolute left-0 top-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-white hover:bg-opacity-30 transition-opacity"
                          onMouseDown={(e) => handleResizeStart(e, task, 'left')}
                        />
                        <div
                          className="absolute right-0 top-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-white hover:bg-opacity-30 transition-opacity"
                          onMouseDown={(e) => handleResizeStart(e, task, 'right')}
                        />
                      </div>
                    )}

                    {/* Parent Task Bar */}
                    {isParent && (
                      <div
                        className="absolute top-1/2 -translate-y-1/2"
                        style={{
                          left: `${position.left}px`,
                          width: `${position.width}px`,
                          height: '18px',
                        }}
                      >
                        <div className="relative h-full">
                          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-gray-800 rounded" />
                          <div className="absolute left-0 top-0 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-gray-800" />
                          <div className="absolute right-0 top-0 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-gray-800" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              
              {/* Dependency Lines SVG Overlay */}
              <svg
                className="absolute top-0 left-0 pointer-events-none"
                style={{
                  width: `${timelineHeaders.length * scaledCellWidth}px`,
                  height: `${visibleTasks.length * 44}px`,
                }}
              >
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill="#f97316" />
                  </marker>
                </defs>
                
                {visibleTasks.map((task, taskIndex) => {
                  if (!task.dependencies || task.dependencies.length === 0) return null;
                  
                  return task.dependencies.map(sourceId => {
                    const sourceTask = visibleTasks.find(t => t.id === sourceId);
                    if (!sourceTask) return null;
                    
                    const sourceIndex = visibleTasks.findIndex(t => t.id === sourceId);
                    const sourcePos = getTaskPosition(sourceTask);
                    const targetPos = getTaskPosition(task);
                    
                    // End of source task
                    const x1 = sourcePos.left + sourcePos.width;
                    const y1 = sourceIndex * 44 + 22;
                    
                    // Start of target task
                    const x2 = targetPos.left;
                    const y2 = taskIndex * 44 + 22;
                    
                    // Calculate path with elbow connector
                    const midX = (x1 + x2) / 2;
                    const path = `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
                    
                    return (
                      <path
                        key={`${sourceId}-${task.id}`}
                        d={path}
                        stroke="#f97316"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                      />
                    );
                  });
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-white border-t p-2 text-xs text-gray-600 flex justify-between items-center">
        <div className="flex gap-4">
          <span>Total: {tasks.length}</span>
          <span>Visible: {visibleTasks.length}</span>
          <span>View: {viewMode}</span>
          <span>Zoom: {zoomLevel}%</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>Critical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>Complete</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-2 bg-gray-800 rounded"></div>
            <span>Summary</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
