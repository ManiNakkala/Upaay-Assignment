import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { Task } from '../types';

export const useFilteredTasks = () => {
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  const filters = useSelector((state: RootState) => state.tasks.filters);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task: Task) => {
      // Category filter
      if (filters.category && task.category !== filters.category) {
        return false;
      }

      // Priority filter
      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }

      // Due date filter (placeholder for future implementation)
      if (filters.dueDate) {
        // Add due date filtering logic here
      }

      return true;
    });
  }, [tasks, filters]);

  const tasksByStatus = useMemo(() => {
    return {
      todo: filteredTasks.filter(task => task.status === 'todo'),
      inprogress: filteredTasks.filter(task => task.status === 'inprogress'),
      done: filteredTasks.filter(task => task.status === 'done'),
    };
  }, [filteredTasks]);

  return { filteredTasks, tasksByStatus };
};