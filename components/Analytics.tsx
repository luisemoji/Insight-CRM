
import React, { useState, useCallback } from 'react';
import Widget from './Widget';
import RevenueLineChart from './charts/RevenueLineChart';
import DealStageBarChart from './charts/DealStageBarChart';
import { DollarSignIcon, TargetIcon } from './icons/ChartIcons';

const analyticsMetrics = [
    { id: 'avg-deal', title: 'Tamaño Promedio del Trato', value: '$4,580', change: '+5.1%', Icon: DollarSignIcon, color: 'text-green-400' },
    { id: 'close-rate', title: 'Tasa de Cierre', value: '28.3%', change: '+1.2%', Icon: TargetIcon, color: 'text-cyan-400' },
];

const Analytics: React.FC = () => {
    const [loadingWidgets, setLoadingWidgets] = useState<Record<string, boolean>>({});

    const handleRefresh = useCallback((id: string) => {
        setLoadingWidgets(prev => ({ ...prev, [id]: true }));
        setTimeout(() => {
            setLoadingWidgets(prev => ({ ...prev, [id]: false }));
        }, 1000);
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-4">
                <h1 className="text-2xl font-bold font-heading text-white mb-4">Página de Analytics</h1>
            </div>
            
            {analyticsMetrics.map((metric, index) => (
                <div key={index} className="lg:col-span-2">
                    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl shadow-lg p-4 h-full flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden">
                        {loadingWidgets[metric.id] && (
                            <div className="absolute inset-0 z-20 bg-gray-950/40 backdrop-blur-[2px] flex items-center justify-center">
                                <div className="w-6 h-6 border-3 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
                            </div>
                        )}
                        <div className="flex justify-between items-start">
                            <h3 className="text-sm font-medium text-gray-400">{metric.title}</h3>
                            <div className="flex items-center space-x-2">
                                <button 
                                    onClick={() => handleRefresh(metric.id)}
                                    className="p-1 rounded text-gray-500 hover:text-cyan-400 hover:bg-gray-800 transition-all"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </button>
                                <div className={`p-2 rounded-full bg-gray-800 ${metric.color}`}>
                                    <metric.Icon />
                                </div>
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
                 <Widget 
                    title="Ingresos Mensuales" 
                    onMove={() => {}} 
                    onRefresh={() => handleRefresh('revenue-chart')}
                    isFirst={true} 
                    isLast={true}
                    isLoading={loadingWidgets['revenue-chart']}
                >
                    <RevenueLineChart />
                </Widget>
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-4">
                <Widget 
                    title="Distribución de Tratos por Etapa" 
                    onMove={() => {}} 
                    onRefresh={() => handleRefresh('deal-chart')}
                    isFirst={true} 
                    isLast={true}
                    isLoading={loadingWidgets['deal-chart']}
                >
                    <DealStageBarChart />
                </Widget>
            </div>
        </div>
    );
};

export default Analytics;
