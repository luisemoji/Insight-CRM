
import React, { useState, useCallback, useEffect } from 'react';
import { WidgetConfig, WidgetType, DateRangeOption } from '../types';
import Widget from './Widget';
import KeyMetrics from './KeyMetrics';
import SalesFunnelChart from './charts/SalesFunnelChart';
import LeadSourcePieChart from './charts/LeadSourcePieChart';
import CampaignBarChart from './charts/CampaignBarChart';
import ActivityHeatmap from './ActivityHeatmap';
import RecentActivity from './RecentActivity';
import AIInsights from './AIInsights';
import DateRangeFilter from './DateRangeFilter';

const initialWidgets: WidgetConfig[] = [
  { id: WidgetType.KeyMetrics, title: 'Métricas Clave', gridSpan: 4 },
  { id: WidgetType.AIInsights, title: 'AI Strategy Assistant', gridSpan: 2 },
  { id: WidgetType.SalesFunnel, title: 'Embudo de Conversión', gridSpan: 2 },
  { id: WidgetType.LeadSources, title: 'Fuentes de Leads', gridSpan: 2 },
  { id: WidgetType.ActivityHeatmap, title: 'Mapa de Actividad Semanal', gridSpan: 4 },
  { id: WidgetType.CampaignPerformance, title: 'Rendimiento de Campañas', gridSpan: 2 },
  { id: WidgetType.RecentActivity, title: 'Actividad Reciente', gridSpan: 2 },
];

const renderWidgetComponent = (widgetId: WidgetType) => {
  switch (widgetId) {
    case WidgetType.KeyMetrics:
      return <KeyMetrics />;
    case WidgetType.AIInsights:
      return <AIInsights />;
    case WidgetType.SalesFunnel:
      return <SalesFunnelChart />;
    case WidgetType.LeadSources:
      return <LeadSourcePieChart />;
    case WidgetType.CampaignPerformance:
      return <CampaignBarChart />;
    case WidgetType.ActivityHeatmap:
      return <ActivityHeatmap />;
    case WidgetType.RecentActivity:
      return <RecentActivity />;
    default:
      return null;
  }
};

const Dashboard: React.FC = () => {
  const [widgets, setWidgets] = useState<WidgetConfig[]>(() => {
    const saved = localStorage.getItem('dashboard_layout');
    return saved ? JSON.parse(saved) : initialWidgets;
  });

  const [dateRange, setDateRange] = useState<DateRangeOption>('30D');
  const [globalLoading, setGlobalLoading] = useState(false);
  const [loadingWidgets, setLoadingWidgets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem('dashboard_layout', JSON.stringify(widgets));
  }, [widgets]);

  const handleDateRangeChange = (option: DateRangeOption) => {
    if (option === dateRange) return;
    setDateRange(option);
    
    // Simular carga de datos global
    setGlobalLoading(true);
    setTimeout(() => {
      setGlobalLoading(false);
    }, 800);
  };

  const handleRefreshWidget = useCallback((id: WidgetType) => {
    setLoadingWidgets(prev => ({ ...prev, [id]: true }));
    // Simular recarga de datos específica del widget
    setTimeout(() => {
      setLoadingWidgets(prev => ({ ...prev, [id]: false }));
    }, 1200);
  }, []);

  const moveWidget = useCallback((index: number, direction: 'up' | 'down') => {
    setWidgets(prevWidgets => {
      const newWidgets = [...prevWidgets];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;

      if (targetIndex >= 0 && targetIndex < newWidgets.length) {
        [newWidgets[index], newWidgets[targetIndex]] = [newWidgets[targetIndex], newWidgets[index]];
      }
      return newWidgets;
    });
  }, []);


  return (
    <div className="space-y-6">
      {/* Dashboard Header with Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white">Dashboard de Ventas</h1>
          <p className="text-sm text-gray-400">Analizando el periodo seleccionado</p>
        </div>
        <DateRangeFilter selected={dateRange} onSelect={handleDateRangeChange} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {widgets.map((widget, index) => (
          <div 
            key={widget.id} 
            className={`col-span-1 md:col-span-2 lg:col-span-${widget.gridSpan} animate-slide-up`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <Widget 
              title={widget.title} 
              onMove={(dir) => moveWidget(index, dir)}
              onRefresh={() => handleRefreshWidget(widget.id)}
              isFirst={index === 0}
              isLast={index === widgets.length - 1}
              isLoading={globalLoading || loadingWidgets[widget.id]}
            >
              {renderWidgetComponent(widget.id)}
            </Widget>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
