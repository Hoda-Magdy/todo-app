import { TodoFilter as FilterType } from '../types/todo';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  todoStats: {
    total: number;
    active: number;
    completed: number;
  };
}

export const TodoFilter = ({ currentFilter, onFilterChange, todoStats }: TodoFilterProps) => {
  const filters: { key: FilterType; label: string; count?: number }[] = [
    { key: 'all', label: 'All', count: todoStats.total },
    { key: 'active', label: 'Active', count: todoStats.active },
    { key: 'completed', label: 'Completed', count: todoStats.completed },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilter === key
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {label}
          {count !== undefined && (
            <span className="ml-2 px-2 py-1 text-xs bg-white bg-opacity-20 rounded-full">
              {count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};
