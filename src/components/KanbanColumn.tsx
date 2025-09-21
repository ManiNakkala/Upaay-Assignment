import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { Task } from '../types';
import { TaskCard } from './TaskCard';
import { AddTaskCard } from './AddTaskCard';
import { Badge } from './ui/badge';

interface KanbanColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  color: string;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  status,
  tasks,
  color,
}) => {
  return (
    <div className="bg-neutral-100 rounded-t-2xl">
      <div className={`p-4 border-b-2 border-[${color}]`}>
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 bg-[${color}] rounded`} />
          <span className="[font-family:'Inter',Helvetica] font-medium text-[#0d062d] text-base">
            {title}
          </span>
          <Badge
            variant="secondary"
            className="ml-auto bg-[#e0e0e0] text-[#615e6d] text-xs rounded-full"
          >
            {tasks.length}
          </Badge>
        </div>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-4 min-h-[400px] ${
              snapshot.isDraggingOver ? 'bg-blue-50' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
            <AddTaskCard status={status} />
          </div>
        )}
      </Droppable>
    </div>
  );
};