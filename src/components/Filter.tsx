import React from 'react';
import { Filter as FilterIcon } from 'lucide-react';
import { FilterStatus } from '../types/task';
import useTaskStore from '../store/taskStore';

const Filter: React.FC = () => {
  const { filter, setFilter } = useTaskStore();

  const filters: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'active', label: '进行中' },
    { value: 'completed', label: '已完成' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center gap-3">
        <FilterIcon size={20} className="text-gray-500" />
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === f.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
