import React, { ReactNode } from 'react';
import { ArrowUpIcon, ArrowDownIcon } from './icons/ArrowIcons';

interface WidgetProps {
  title: string;
  children: ReactNode;
  onMove: (direction: 'up' | 'down') => void;
  isFirst: boolean;
  isLast: boolean;
}

const Widget: React.FC<WidgetProps> = ({ title, children, onMove, isFirst, isLast }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl shadow-lg h-full flex flex-col transition-all duration-300 hover:border-cyan-500/50">
      <header className="p-4 flex justify-between items-center border-b border-gray-700">
        <h2 className="text-lg font-semibold text-gray-100 font-heading">{title}</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => onMove('up')} 
            disabled={isFirst}
            className="p-1 rounded-md text-gray-400 hover:bg-gray-700 hover:text-cyan-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Move widget up"
          >
            <ArrowUpIcon />
          </button>
          <button 
            onClick={() => onMove('down')}
            disabled={isLast}
            className="p-1 rounded-md text-gray-400 hover:bg-gray-700 hover:text-cyan-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Move widget down"
          >
            <ArrowDownIcon />
          </button>
        </div>
      </header>
      <main className="p-4 flex-grow">
        {children}
      </main>
    </div>
  );
};

export default Widget;