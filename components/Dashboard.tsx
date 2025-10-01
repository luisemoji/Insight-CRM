import React, { useState, useCallback } from 'react';
import { WidgetConfig, WidgetType } from '../types';
import Widget from './Widget';
import KeyMetrics from './KeyMetrics';
import SalesFunnelChart from './charts/SalesFunnelChart';
import LeadSourcePieChart from './charts/LeadSourcePieChart';
import CampaignBarChart from './charts/CampaignBarChart';
import ActivityHeatmap from './ActivityHeatmap';
import RecentActivity from './RecentActivity';

const initialWidgets: WidgetConfig[] = [
  { id: WidgetType.KeyMetrics, title: 'Métricas Clave', gridSpan: 4 },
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
  const [widgets, setWidgets] = useState<WidgetConfig[]>(initialWidgets);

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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {widgets.map((widget, index) => (
        <div key={widget.id} className={`col-span-1 md:col-span-2 lg:col-span-${widget.gridSpan}`}>
          <Widget 
            title={widget.title} 
            onMove={(dir) => moveWidget(index, dir)}
            isFirst={index === 0}
            isLast={index === widgets.length - 1}
          >
            {renderWidgetComponent(widget.id)}
          </Widget>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
