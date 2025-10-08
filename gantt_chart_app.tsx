import React, { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Save, Download, Upload, ChevronDown, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';

const GanttChart = () => {
  const [viewMode, setViewMode] = useState('week'); // 'day', 'week', 'month', 'quarter'
  const [zoomLevel, setZoomLevel] = useState(100);
  const [tasks, setTasks] = useState([
    { 
      id: '1', 
      wbs: '1',
      name: 'TỔNG TIẾN ĐỘ DỰ ÁN GIA LONG', 
      startDate: '2026-01-05',
      duration: 975,
      progress: 0,
      assignee: 'Ban QLDA',
      color: '#ef4444',
      level: 0,
      collapsed: false,
      children: ['1.1', '1.2'],
      notes: '',
      priority: 'high'
    },
    { 
      id: '1.1', 
      wbs: '1.1',
      name: 'Công tác chuẩn bị', 
      startDate: '2026-01-05',
      duration: 65,
      progress: 30,
      assignee: 'Phòng KT',
      color: '#3b82f6',
      level: 1,
      collapsed: false,
      children: ['1.1.1', '1.1.2'],
      parentId: '1',
      notes: ''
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
      notes: 'Hoàn thành'
    },
    { 
      id: '1.1.2', 
      wbs: '1.1.2',
      name: 'Xin chủ trương đầu tư', 
      startDate: '2026-01-26',
      duration: 45,
      progress: 0,
      assignee: 'Ban QLDA',
      color: '#3b82f6',
      level: 2,
      collapsed: false,
      children: [],
      parentId: '1.1',
      notes: ''
    },
    { 
      id: '1.2', 
      wbs: '1.2',
      name: 'Giai đoạn chuẩn bị đầu tư', 
      startDate: '2026-03-12',
      duration: 190,
      progress: 0,
      assignee: 'Phòng ĐT',
      color: '#3b82f6',
      level: 1,
      collapsed: false,
      children: [],
      parentId: '1',
      notes: ''
    },
  ]);

  const [selectedTask, setSelectedTask] = useState(null);
  const [draggingTask, setDraggingTask] = useState(null);
  const [resizingTask, setResizingTask] = useState(null);
  const [dragStart, setDragStart] = useState({ x: 0, startDate: null });
  const [showAddForm, setShowAddForm] = useState(false);
  const [criticalPath, setCriticalPath] = useState([]);
  const [showSidebar, setShowSidebar] = useState(true);
  const chartRef = useRef(null);

  const startYear = 2026;
  const startMonth = 0; // January
  const totalDays = 365 * 2; // 2 years

  // Generate timeline based on view mode
  const getTimelineHeaders = () => {
    const headers = [];
    const startDate = new Date(startYear, startMonth, 1);

    switch(viewMode) {
      case 'day':
        for (let i = 0; i < totalDays; i++) {
          const date = new Date(startDate);
          date.setDate(date.getDate() + i);
          headers.push({
            label: date.getDate().toString(),
            sublabel: date.toLocaleDateString('en-US', { month: 'short' }),
            date: date,
            index: i
          });
        }
        break;
      case 'week':
        for (let i = 0; i < Math.ceil(totalDays / 7); i++) {
          const date = new Date(startDate);
          date.setDate(date.getDate() + i * 7);
          headers.push({
            label: `W${i + 1}`,
            sublabel: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            date: date,
            index: i
          });
        }
        break;
      case 'month':
        for (let i = 0; i < 24; i++) {
          const date = new Date(startYear, startMonth + i, 1);
          headers.push({
            label: date.toLocaleDateString('en-US', { month: 'short' }),
            sublabel: date.getFullYear().toString(),
            date: date,
            index: i
          });
        }
        break;
      case 'quarter':
        for (let i = 0; i < 8; i++) {
          const date = new Date(startYear, startMonth + i * 3, 1);
          headers.push({
            label: `Q${Math.floor(i % 4) + 1}`,
            sublabel: date.getFullYear().toString(),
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
    const date = new Date(startDate);
    date.setDate(date.getDate() + duration);
    return date.toISOString().split('T')[0];
  };

  // Calculate position in timeline
  const getTaskPosition = (task) => {
    const taskStart = new Date(task.startDate);
    const timelineStart = new Date(startYear, startMonth, 1);
    const diffTime = taskStart - timelineStart;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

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
    if (task.children?.length > 0) return; // Don't drag parent tasks
    e.stopPropagation();
    setDraggingTask(task.id);
    setDragStart({ x: e.clientX, startDate: task.startDate });
  };

  // Handle drag
  const handleDrag = (e) => {
    if (!draggingTask) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaDays = pixelsToDays(deltaX);
    
    const newStartDate = new Date(dragStart.startDate);
    newStartDate.setDate(newStartDate.getDate() + deltaDays);

    setTasks(tasks.map(t => 
      t.id === draggingTask 
        ? { ...t, startDate: newStartDate.toISOString().split('T')[0] }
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
          const newStartDate = new Date(dragStart.startDate);
          newStartDate.setDate(newStartDate.getDate() + deltaDays);
          const newDuration = Math.max(1, dragStart.duration - deltaDays);
          return { ...t, startDate: newStartDate.toISOString().split('T')[0], duration: newDuration };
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
      startDate: new Date().toISOString().split('T')[0],
      duration: 5,
      progress: 0,
      assignee: '',
      color: '#3b82f6',
      level: level,
      collapsed: false,
      children: [],
      parentId: parentId,
      notes: ''
    };

    setTasks([...tasks, newTask]);
    
    if (parent) {
      setTasks(tasks.map(t => 
        t.id === parentId 
          ? { ...t, children: [...(t.children || []), newId] }
          : t
      ));
    }
  };

  // Delete task
  const deleteTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    // Delete all children recursively
    const deleteRecursive = (id) => {
      const t = tasks.find(task => task.id === id);
      if (t?.children) {
        t.children.forEach(childId => deleteRecursive(childId));
      }
      setTasks(prev => prev.filter(task => task.id !== id));
    };

    if (window.confirm(`Delete "${task.name}" and all its subtasks?`)) {
      deleteRecursive(taskId);
    }
  };

  // Update task inline
  const updateTaskField = (taskId, field, value) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, [field]: value } : t
    ));
  };

  // Export to JSON
  const exportData = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gantt_chart.json';
    link.click();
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
        } catch (err) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const visibleTasks = tasks.filter(isTaskVisible);

  return (
    <div className="w-full h-screen bg-gray-50 flex flex-col">
      {/* Toolbar */}
      <div className="bg-white border-b p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-700">Gantt Chart - MS Project Style</h1>
          
          <div className="flex gap-3 items-center">
            {/* View Mode */}
            <div className="flex gap-1 bg-gray-100 rounded p-1">
              {['day', 'week', 'month', 'quarter'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1 rounded text-sm capitalize ${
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
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
              >
                <Minimize2 size={16} />
              </button>
              <span className="text-sm w-12 text-center">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
              >
                <Maximize2 size={16} />
              </button>
            </div>

            {/* Actions */}
            <button
              onClick={() => addTask()}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              <Plus size={18} /> Add Task
            </button>

            <button
              onClick={exportData}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              <Download size={18} /> Export
            </button>

            <label className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 cursor-pointer">
              <Upload size={18} /> Import
              <input type="file" accept=".json" onChange={importData} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Task List Panel */}
        {showSidebar && (
          <div className="w-1/3 bg-white border-r overflow-auto">
            <div className="sticky top-0 bg-gray-100 border-b z-10">
              <div className="flex text-xs font-semibold">
                <div className="w-12 p-2 border-r">WBS</div>
                <div className="flex-1 p-2 border-r">Task Name</div>
                <div className="w-24 p-2 border-r text-center">Duration</div>
                <div className="w-20 p-2 border-r text-center">Progress</div>
                <div className="w-32 p-2">Assignee</div>
              </div>
            </div>

            {visibleTasks.map(task => (
              <div
                key={task.id}
                className={`flex text-sm border-b hover:bg-blue-50 ${
                  selectedTask?.id === task.id ? 'bg-blue-100' : ''
                }`}
                onClick={() => setSelectedTask(task)}
              >
                <div className="w-12 p-2 border-r text-xs">{task.wbs}</div>
                
                <div className="flex-1 p-2 border-r flex items-center gap-1">
                  <span style={{ marginLeft: `${task.level * 16}px` }}>
                    {task.children?.length > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCollapse(task.id);
                        }}
                        className="mr-1"
                      >
                        {task.collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                      </button>
                    )}
                  </span>
                  <input
                    type="text"
                    value={task.name}
                    onChange={(e) => updateTaskField(task.id, 'name', e.target.value)}
                    className={`flex-1 bg-transparent outline-none ${
                      task.level === 0 ? 'font-bold' : ''
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>

                <div className="w-24 p-2 border-r text-center">
                  <input
                    type="number"
                    value={task.duration}
                    onChange={(e) => updateTaskField(task.id, 'duration', parseInt(e.target.value))}
                    className="w-full bg-transparent text-center outline-none"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>

                <div className="w-20 p-2 border-r">
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={task.progress}
                      onChange={(e) => updateTaskField(task.id, 'progress', Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                      className="w-12 bg-transparent text-center text-xs outline-none"
                      onClick={(e) => e.stopPropagation()}
                      min="0"
                      max="100"
                    />
                    <span className="text-xs">%</span>
                  </div>
                </div>

                <div className="w-32 p-2">
                  <input
                    type="text"
                    value={task.assignee}
                    onChange={(e) => updateTaskField(task.id, 'assignee', e.target.value)}
                    className="w-full bg-transparent text-xs outline-none"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Timeline Chart */}
        <div className="flex-1 overflow-auto" ref={chartRef} style={{ userSelect: 'none' }}>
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
            <div>
              {visibleTasks.map((task, idx) => {
                const position = getTaskPosition(task);
                const isDragging = draggingTask === task.id;
                const isResizing = resizingTask?.id === task.id;
                const endDate = calculateEndDate(task.startDate, task.duration);
                const isParent = task.children?.length > 0;

                return (
                  <div
                    key={task.id}
                    className="relative border-b"
                    style={{ height: '48px' }}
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
                        className={`absolute top-1/2 -translate-y-1/2 rounded cursor-move group ${
                          isDragging || isResizing ? 'shadow-lg z-20' : 'z-10'
                        }`}
                        style={{
                          left: `${position.left}px`,
                          width: `${position.width}px`,
                          height: '28px',
                          backgroundColor: task.color,
                          cursor: isDragging ? 'grabbing' : 'grab',
                          transition: isDragging || isResizing ? 'none' : 'all 0.2s',
                        }}
                        onMouseDown={(e) => handleDragStart(e, task)}
                        title={`${task.name}\n${task.startDate} - ${endDate}\n${task.duration} days`}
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
                          className="absolute left-0 top-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-white hover:bg-opacity-30"
                          onMouseDown={(e) => handleResizeStart(e, task, 'left')}
                        />
                        <div
                          className="absolute right-0 top-0 bottom-0 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 hover:bg-white hover:bg-opacity-30"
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
                          height: '20px',
                        }}
                      >
                        <div className="relative h-full">
                          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-gray-800 rounded" />
                          <div className="absolute left-0 top-0 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-800" />
                          <div className="absolute right-0 top-0 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-800" />
                        </div>
                      </div>
                    )}

                    {/* Delete button */}
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 hover:opacity-100 text-red-600 hover:text-red-800 z-30"
                      title="Delete task"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-white border-t p-2 text-xs text-gray-600 flex justify-between items-center">
        <div>Total Tasks: {tasks.length} | Visible: {visibleTasks.length}</div>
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