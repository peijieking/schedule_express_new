import React, { useState } from 'react';
import { CheckCircle2, Circle, Trash2, Edit2, GripVertical } from 'lucide-react';
import { Task } from '../types/task';
import useTaskStore from '../store/taskStore';
import TaskEditForm from './TaskEditForm';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { updateTask, deleteTask } = useTaskStore();

  const handleToggleComplete = () => {
    updateTask(task.id, { completed: !task.completed });
  };

  const handleDelete = () => {
    deleteTask(task.id);
  };

  if (isEditing) {
    return <TaskEditForm task={task} onCancel={() => setIsEditing(false)} />;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <div className="mt-1 flex-shrink-0 cursor-grab active:cursor-grabbing">
          <GripVertical size={20} className="text-gray-300 hover:text-gray-500 transition-colors" />
        </div>

        <button
          onClick={handleToggleComplete}
          className="mt-1 flex-shrink-0"
        >
          {task.completed ? (
            <CheckCircle2 size={24} className="text-accent" />
          ) : (
            <Circle size={24} className="text-gray-300 hover:text-primary transition-colors" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3
              className={`text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
            >
              {task.title}
            </h3>
            {task.category && (
              <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                {task.category}
              </span>
            )}
          </div>

          {task.description && (
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-400 hover:text-primary rounded-lg transition-colors"
            aria-label="编辑任务"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
            aria-label="删除任务"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
