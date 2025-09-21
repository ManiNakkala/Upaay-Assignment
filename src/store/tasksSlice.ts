import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, TaskState } from '../types';
import { v4 as uuidv4 } from 'uuid';

const initialState: TaskState = {
  tasks: [
    {
      id: '1',
      title: 'Brainstorming',
      description: 'Brainstorming brings team members\' diverse experience into play.',
      status: 'todo',
      priority: 'low',
      category: 'Design',
      assignees: ['/ellipse-12-8.png', '/ellipse-13-8.png', '/ellipse-15-7.png'],
      comments: 12,
      files: 0,
      createdAt: new Date().toISOString(),
    },
    {
      id: '4',
      title: 'Onboarding Illustrations',
      description: 'Illustrations for the onboarding process and key features.',
      status: 'inprogress',
      priority: 'low',
      category: 'Design',
      assignees: ['/ellipse-13-8.png'],
      comments: 4,
      files: 1,
      createdAt: new Date().toISOString(),
    },
    {
      id: '5',
      title: 'Design System',
      description: 'It just needs to adapt the UI from what you did before',
      status: 'done',
      priority: 'medium',
      category: 'Design',
      assignees: ['/ellipse-12-8.png', '/ellipse-15-7.png', '/ellipse-13-8.png'],
      comments: 12,
      files: 15,
      createdAt: new Date().toISOString(),
    },
    {
      id: '6',
      title: 'Moodboard',
      description: 'Visual direction and style exploration for the project.',
      status: 'done',
      priority: 'low',
      category: 'Design',
      assignees: ['/ellipse-12-8.png', '/ellipse-13-8.png'],
      comments: 9,
      files: 7,
      createdAt: new Date().toISOString(),
    },
  ],
  filters: {
    category: '',
    priority: '',
    dueDate: '',
  },
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt'>>) => {
      const newTask: Task = {
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      state.tasks.push(newTask);
    },
    updateTask: (state, action: PayloadAction<{ id: string; updates: Partial<Task> }>) => {
      const { id, updates } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = { ...state.tasks[taskIndex], ...updates };
      }
    },
    moveTask: (state, action: PayloadAction<{ id: string; newStatus: Task['status'] }>) => {
      const { id, newStatus } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex].status = newStatus;
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    reorderTasks: (state, action: PayloadAction<{ sourceIndex: number; destinationIndex: number; sourceStatus: Task['status']; destinationStatus: Task['status'] }>) => {
      const { sourceIndex, destinationIndex, sourceStatus, destinationStatus } = action.payload;
      
      const sourceTasks = state.tasks.filter(task => task.status === sourceStatus);
      const destinationTasks = state.tasks.filter(task => task.status === destinationStatus);
      
      if (sourceStatus === destinationStatus) {
        // Reordering within the same column
        const [removed] = sourceTasks.splice(sourceIndex, 1);
        sourceTasks.splice(destinationIndex, 0, removed);
        
        // Update the state
        const otherTasks = state.tasks.filter(task => task.status !== sourceStatus);
        state.tasks = [...otherTasks, ...sourceTasks];
      } else {
        // Moving between columns
        const [removed] = sourceTasks.splice(sourceIndex, 1);
        removed.status = destinationStatus;
        destinationTasks.splice(destinationIndex, 0, removed);
        
        // Update the state
        const otherTasks = state.tasks.filter(task => task.status !== sourceStatus && task.status !== destinationStatus);
        state.tasks = [...otherTasks, ...sourceTasks, ...destinationTasks];
      }
    },
    setFilters: (state, action: PayloadAction<Partial<TaskState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        priority: '',
        dueDate: '',
      };
    },
  },
});

export const {
  addTask,
  updateTask,
  moveTask,
  deleteTask,
  reorderTasks,
  setFilters,
  clearFilters,
} = tasksSlice.actions;

export default tasksSlice.reducer;