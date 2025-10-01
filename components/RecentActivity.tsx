import React from 'react';
import { recentActivityData } from '../data/mockData';

const RecentActivity: React.FC = () => {
    return (
        <div className="flow-root h-[300px] overflow-y-auto">
            <ul className="-my-4 divide-y divide-gray-700">
                {recentActivityData.map((item) => (
                    <li key={item.id} className="flex items-center py-4 space-x-4">
                        <div className="flex-shrink-0">
                            <img className="h-10 w-10 rounded-full" src={item.user.avatar} alt={item.user.name} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-200 truncate">
                                {item.user.name}
                            </p>
                            <p className="text-sm text-gray-400 truncate">
                                {item.action} <span className="font-semibold text-cyan-400">{item.target}</span>
                            </p>
                        </div>
                        <div className="inline-flex items-center text-xs font-semibold text-gray-500">
                            {item.time}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RecentActivity;