import React, { useState, useEffect } from 'react';
import { Tag } from '../types/Task';

interface TaskFormProps {
  onSubmit: (title: string, description?: string, tag: Tag) => void;
  editingTask?: { title: string; description?: string; tag: Tag } | null;
  onCancel?: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, editingTask, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState<Tag>('personal');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setTag(editingTask.tag);
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit(title.trim(), description.trim() || undefined, tag);
      setTitle('');
      setDescription('');
      setTag('personal');
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title">任务标题 *</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="请输入任务标题"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="task-description">任务描述</label>
        <textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="请输入任务描述（可选）"
        />
      </div>
      <div className="form-group">
        <label htmlFor="task-tag">分类标签</label>
        <select
          id="task-tag"
          value={tag}
          onChange={(e) => setTag(e.target.value as Tag)}
        >
          <option value="work">工作</option>
          <option value="personal">个人</option>
          <option value="shopping">购物</option>
          <option value="study">学习</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        {editingTask && onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            取消
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {editingTask ? '更新任务' : '添加任务'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
