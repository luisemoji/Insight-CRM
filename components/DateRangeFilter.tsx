
import React from 'react';
import { DateRangeOption } from '../types';

interface DateRangeFilterProps {
  selected: DateRangeOption;
  onSelect: (option: DateRangeOption) => void;
}

const options: { value: DateRangeOption; label: string }[] = [
  { value: '7D', label: 'Últimos 7 días' },
  { value: '30D', label: 'Últimos 30 días' },
  { value: '90D', label: 'Últimos 90 días' },
  { value: 'YTD', label: 'Este Año' },
];

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex bg-gray-900 border border-gray-800 rounded-lg p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onSelect(option.value)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
            selected === option.value
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default DateRangeFilter;
