import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { MoreHorizontalIcon, MessageCircleIcon, FolderIcon } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Task } from '../types';
import { deleteTask, moveTask } from '../store/tasksSlice';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

interface TaskCardProps {
  task: Task;
  index: number;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
  const dispatch = useDispatch();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-[#d8727d1a] text-[#d8727d]';
      case 'medium':
        return 'bg-[#83c29d33] text-[#67b266]';
      case 'low':
        return 'bg-[#dfa87433] text-[#d58c48]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const handleStatusChange = (newStatus: Task['status']) => {
    dispatch(moveTask({ id: task.id, newStatus }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(task.id));
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-2xl border-0 shadow-sm mb-4 ${
            snapshot.isDragging ? 'rotate-3 shadow-lg' : ''
          } ${index === 1 && task.status === 'todo' ? 'rotate-3' : ''}`}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <Badge className={getPriorityColor(task.priority)}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </Badge>
              <div className="relative group">
                <Button variant="ghost" size="sm" className="p-1 h-auto">
                  <MoreHorizontalIcon className="w-4 h-4 text-[#0d062d]" />
                </Button>
                <div className="absolute right-0 top-8 bg-white shadow-lg rounded-lg border p-2 hidden group-hover:block z-10">
                  <div className="space-y-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStatusChange('todo')}
                      className="w-full justify-start text-xs"
                    >
                      Move to To Do
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStatusChange('inprogress')}
                      className="w-full justify-start text-xs"
                    >
                      Move to In Progress
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStatusChange('done')}
                      className="w-full justify-start text-xs"
                    >
                      Move to Done
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleDelete}
                      className="w-full justify-start text-xs text-red-600 hover:text-red-700"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="[font-family:'Inter',Helvetica] font-semibold text-[#0d062d] text-lg mb-2">
              {task.title}
            </h3>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#787486] text-xs mb-6">
              {task.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex -space-x-1">
                {task.assignees.slice(0, 3).map((avatar, index) => (
                  <Avatar key={index} className="w-6 h-6 border border-white">
                    <AvatarImage src={avatar} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                ))}
                {task.assignees.length > 3 && (
                  <div className="w-6 h-6 bg-[#f3d7da] rounded-full border border-white flex items-center justify-center">
                    <span className="text-[#d15b67] text-xs font-medium">
                      +{task.assignees.length - 3}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs text-[#787486]">
                <div className="flex items-center gap-1">
                  <MessageCircleIcon className="w-4 h-4" />
                  <span>{task.comments} comments</span>
                </div>
                <div className="flex items-center gap-1">
                  <FolderIcon className="w-4 h-4" />
                  <span>{task.files} files</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </Draggable>
  );
};