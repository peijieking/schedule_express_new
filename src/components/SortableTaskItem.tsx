import React from 'react';
import { Task } from '../types/Task';
import {
  useSortable,
  SortableItem,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableTaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const SortableTaskItem: React.FC<SortableTaskItemProps> = ({ task, onToggle, onDelete, onEdit }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getTagText = (tag: string): string => {
    const tagMap: Record<string, string> = {
      work: '工作',
      personal: '个人',
      shopping: '购物',
      study: '学习',
    };
    return tagMap[tag] || tag;
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`task-item ${task.completed ? 'completed' : ''}`}
    >
      <div className="task-header">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
        <button className="drag-handle" {...attributes} {...listeners}>
          ⋮⋮
        </button>
      </div>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div className="task-meta">
        <span className={`task-tag tag-${task.tag}`}>
          {getTagText(task.tag)}
        </span>
        <span style={{ fontSize: '12px', color: '#6c757d' }}>
          {new Date(task.updatedAt).toLocaleDateString('zh-CN')}
        </span>
      </div>
      <div className="task-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(task)}
        >
          编辑
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(task.id)}
        >
          删除
        </button>
      </div>
    </li>
  );
};

export default SortableTaskItem;