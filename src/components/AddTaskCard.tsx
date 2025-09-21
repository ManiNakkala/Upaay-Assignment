import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/tasksSlice';
import { Task } from '../types';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface AddTaskCardProps {
  status: Task['status'];
}

export const AddTaskCard: React.FC<AddTaskCardProps> = ({ status }) => {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      dispatch(addTask({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        category,
        assignees: ['/ellipse-12-8.png'], // Default assignee
        comments: 0,
        files: 0,
      }));
      
      // Reset form
      setTitle('');
      setDescription('');
      setPriority('medium');
      setCategory('General');
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('General');
    setIsAdding(false);
  };

  if (isAdding) {
    return (
      <Card className="bg-white rounded-2xl border shadow-sm mb-4">
        <CardContent className="p-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-gray-200"
              required
            />
            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-200 rounded-md resize-none h-20 text-sm"
              required
            />
            <div className="flex gap-2">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task['priority'])}
                className="px-3 py-1 border border-gray-200 rounded-md text-sm"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <Input
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-gray-200 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" size="sm" className="bg-[#5030e5] hover:bg-[#4025d1]">
                Add Task
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="bg-[#4f2fe50f] rounded-[10px] border border-dashed border-[#4f2fe596] h-[100px] flex items-center justify-center cursor-pointer hover:bg-[#4f2fe515] transition-colors mb-4"
      onClick={() => setIsAdding(true)}
    >
      <CardContent className="p-0">
        <div className="flex flex-col items-center gap-2">
          <PlusIcon className="w-6 h-6 text-[#4f2fe5]" />
          <span className="text-[#4f2fe5] text-sm font-medium">Add Task</span>
        </div>
      </CardContent>
    </Card>
  );
};