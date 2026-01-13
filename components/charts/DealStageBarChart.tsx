
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dealStageData } from '../../data/mockData';
import { CHART_TOOLTIP_STYLE, CHART_COLORS } from './ChartUtils';

const DealStageBarChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={dealStageData}
          layout="vertical"
          margin={{
            top: 5, right: 30, left: 10, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
          <XAxis type="number" tick={{ fill: CHART_COLORS.muted }} fontSize={10} axisLine={false} tickLine={false} />
          <YAxis dataKey="stage" type="category" tick={{ fill: CHART_COLORS.muted }} fontSize={10} width={80} axisLine={false} tickLine={false} />
          <Tooltip 
             contentStyle={CHART_TOOLTIP_STYLE}
             cursor={{ fill: 'rgba(255,255,255,0.05)' }}
          />
          <Bar 
            dataKey="count" 
            fill={CHART_COLORS.accent} 
            name="Nº de Tratos" 
            radius={[0, 4, 4, 0]}
            barSize={24}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DealStageBarChart;