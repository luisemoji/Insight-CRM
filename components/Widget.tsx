
import React, { ReactNode } from 'react';
import { ArrowUpIcon, ArrowDownIcon, RefreshIcon } from './icons/ArrowIcons';

interface WidgetProps {
  title: string;
  children: ReactNode;
  onMove: (direction: 'up' | 'down') => void;
  onRefresh?: () => void;
  isFirst: boolean;
  isLast: boolean;
  isLoading?: boolean;
  headerClassName?: string;
  bodyClassName?: string;
}

const Widget: React.FC<WidgetProps> = ({ 
  title, 
  children, 
  onMove, 
  onRefresh, 
  isFirst, 
  isLast, 
  isLoading = false,
  headerClassName = '',
  bodyClassName = ''
}) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl shadow-lg h-full flex flex-col transition-all duration-300 hover:border-cyan-500/50 relative overflow-hidden">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-20 bg-gray-950/40 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300">
           <div className="w-8 h-8 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
        </div>
      )}

      <header className={`p-4 flex justify-between items-center border-b border-gray-700 ${headerClassName}`}>
        <h2 className="text-lg font-semibold text-gray-100 font-heading">{title}</h2>
        <div className="flex items-center space-x-1 sm:space-x-2">
          {onRefresh && (
            <button 
              onClick={onRefresh}
              className="p-1.5 rounded-md text-gray-400 hover:bg-gray-800 hover:text-cyan-400 transition-colors"
              title="Actualizar datos"
            >
              <RefreshIcon />
            </button>
          )}
          <div className="w-px h-4 bg-gray-800 mx-1 hidden sm:block"></div>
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
      <main className={`p-4 flex-grow ${bodyClassName}`}>
        {children}
      </main>
    </div>
  );
};

export default Widget;
