
import React from 'react';
import { UsersIcon, DollarSignIcon, BarChartIcon, TargetIcon } from './icons/ChartIcons';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { sparklineData } from '../data/mockData';

const metrics = [
    { title: 'Ingresos Totales', value: '$78,450', change: '+12.5%', Icon: DollarSignIcon, color: 'text-green-400', sparkColor: '#4ade80' },
    { title: 'Nuevos Clientes', value: '123', change: '+8.2%', Icon: UsersIcon, color: 'text-cyan-400', sparkColor: '#22d3ee' },
    { title: 'Tasa de Conversión', value: '15.7%', change: '-1.8%', Icon: TargetIcon, color: 'text-teal-400', sparkColor: '#2dd4bf' },
    { title: 'Proyectos Activos', value: '24', change: '+2', Icon: BarChartIcon, color: 'text-sky-400', sparkColor: '#38bdf8' },
];

const KeyMetrics: React.FC = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
            {metrics.map((metric, index) => (
                <div key={index} className="bg-gray-900 p-4 rounded-lg flex flex-col justify-between transform hover:scale-[1.02] transition-all duration-300 border border-gray-800 hover:border-gray-700">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-sm font-medium text-gray-400">{metric.title}</h3>
                            <p className="text-2xl font-bold mt-1 text-gray-100">{metric.value}</p>
                        </div>
                        <div className={`p-2 rounded-full bg-gray-800 ${metric.color}`}>
                            <metric.Icon />
                        </div>
                    </div>
                    
                    <div className="mt-4 flex items-end justify-between">
                        <div className="flex flex-col">
                            <span className={`text-xs font-semibold ${metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {metric.change}
                            </span>
                            <span className="text-[10px] text-gray-500">vs mes ant.</span>
                        </div>
                        <div className="w-24 h-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={sparklineData}>
                                    <Line 
                                        type="monotone" 
                                        dataKey="value" 
                                        stroke={metric.sparkColor} 
                                        strokeWidth={2} 
                                        dot={false} 
                                        isAnimationActive={true}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default KeyMetrics;