import React from 'react';
import { UsersIcon, DollarSignIcon, BarChartIcon, TargetIcon } from './icons/ChartIcons';

const metrics = [
    { title: 'Ingresos Totales', value: '$78,450', change: '+12.5%', Icon: DollarSignIcon, color: 'text-green-400' },
    { title: 'Nuevos Clientes', value: '123', change: '+8.2%', Icon: UsersIcon, color: 'text-cyan-400' },
    { title: 'Tasa de Conversión', value: '15.7%', change: '-1.8%', Icon: TargetIcon, color: 'text-teal-400' },
    { title: 'Proyectos Activos', value: '24', change: '+2', Icon: BarChartIcon, color: 'text-sky-400' },
];

const KeyMetrics: React.FC = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
            {metrics.map((metric, index) => (
                <div key={index} className="bg-gray-900 p-4 rounded-lg flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start">
                        <h3 className="text-sm font-medium text-gray-400">{metric.title}</h3>
                        <div className={`p-2 rounded-full bg-gray-800 ${metric.color}`}>
                            <metric.Icon />
                        </div>
                    </div>
                    <div>
                        <p className="text-3xl font-bold mt-2 text-gray-100">{metric.value}</p>
                        <p className={`text-sm ${metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                            {metric.change} vs mes anterior
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default KeyMetrics;