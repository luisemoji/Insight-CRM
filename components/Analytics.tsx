import React from 'react';
import Widget from './Widget';
import RevenueLineChart from './charts/RevenueLineChart';
import DealStageBarChart from './charts/DealStageBarChart';
import { DollarSignIcon, TargetIcon } from './icons/ChartIcons';

const analyticsMetrics = [
    { title: 'Tamaño Promedio del Trato', value: '$4,580', change: '+5.1%', Icon: DollarSignIcon, color: 'text-green-400' },
    { title: 'Tasa de Cierre', value: '28.3%', change: '+1.2%', Icon: TargetIcon, color: 'text-cyan-400' },
];

const Analytics: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-4">
                <h1 className="text-2xl font-bold font-heading text-white mb-4">Página de Analytics</h1>
            </div>
            
            {analyticsMetrics.map((metric, index) => (
                <div key={index} className="lg:col-span-2">
                    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl shadow-lg p-4 h-full flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
                        <div className="flex justify-between items-start">
                            <h3 className="text-sm font-medium text-gray-400">{metric.title}</h3>
                            <div className={`p-2 rounded-full bg-gray-800 ${metric.color}`}>
                                <metric.Icon />
                            </div>
                        </div>
                        <div>
                            <p className="text-3xl font-bold mt-2 text-gray-100">{metric.value}</p>
                            <p className={`text-sm ${metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {metric.change} vs último trimestre
                            </p>
                        </div>
                    </div>
                </div>
            ))}

            <div className="col-span-1 md:col-span-2 lg:col-span-4">
                 <Widget title="Ingresos Mensuales" onMove={() => {}} isFirst={true} isLast={true}>
                    <RevenueLineChart />
                </Widget>
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-4">
                <Widget title="Distribución de Tratos por Etapa" onMove={() => {}} isFirst={true} isLast={true}>
                    <DealStageBarChart />
                </Widget>
            </div>
        </div>
    );
};

export default Analytics;