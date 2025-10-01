import React from 'react';
import { activityHeatmapData } from '../data/mockData';

const getColor = (value: number) => {
  if (value === 0) return 'bg-gray-800/50';
  if (value < 5) return 'bg-teal-900';
  if (value < 10) return 'bg-teal-800';
  if (value < 15) return 'bg-teal-700';
  if (value < 20) return 'bg-teal-600';
  if (value < 25) return 'bg-teal-500';
  return 'bg-teal-400';
};

const ActivityHeatmap: React.FC = () => {
  return (
    <div className="flex flex-col space-y-2">
      <div className="flex">
        <div className="w-10"></div> {/* Spacer for day labels */}
        <div className="grid grid-cols-12 flex-1 gap-1">
          {activityHeatmapData[0].hours.map((h, i) => (
            <div key={i} className="text-center text-xs text-gray-400">{h.hour}</div>
          ))}
        </div>
      </div>
      <div className="flex flex-col space-y-1">
        {activityHeatmapData.map((dayData) => (
          <div key={dayData.day} className="flex items-center">
            <div className="w-10 text-xs text-gray-400 text-center">{dayData.day}</div>
            <div className="grid grid-cols-12 flex-1 gap-1">
              {dayData.hours.map((hourData, hourIndex) => (
                <div key={hourIndex} className="relative group">
                  <div className={`w-full aspect-square rounded ${getColor(hourData.value)}`}></div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 border border-gray-600 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    {hourData.value} interacciones
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end items-center space-x-2 text-xs text-gray-400 mt-2">
          <span>Menos</span>
          <div className="flex space-x-1">
              <div className="w-3 h-3 rounded-sm bg-gray-800/50"></div>
              <div className="w-3 h-3 rounded-sm bg-teal-900"></div>
              <div className="w-3 h-3 rounded-sm bg-teal-700"></div>
              <div className="w-3 h-3 rounded-sm bg-teal-500"></div>
              <div className="w-3 h-3 rounded-sm bg-teal-400"></div>
          </div>
          <span>Más</span>
      </div>
    </div>
  );
};

export default ActivityHeatmap;