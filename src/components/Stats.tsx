import React from 'react';
import useTaskStore from '../store/taskStore';

const Stats: React.FC = () => {
  const { tasks } = useTaskStore();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow-md p-4">
        <p className="text-gray-600 text-sm mb-1">总任务数</p>
        <p className="text-2xl font-bold text-gray-900">{totalTasks}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <p className="text-gray-600 text-sm mb-1">进行中</p>
        <p className="text-2xl font-bold text-primary">{activeTasks}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <p className="text-gray-600 text-sm mb-1">已完成</p>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold text-accent">{completedTasks}</p>
          {totalTasks > 0 && (
            <span className="text-sm text-gray-500">({completionRate}%)</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;
