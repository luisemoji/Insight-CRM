
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { campaignPerformanceData } from '../../data/mockData';
import { CHART_TOOLTIP_STYLE, CHART_COLORS } from './ChartUtils';

const CampaignBarChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={campaignPerformanceData}
          margin={{
            top: 5, right: 20, left: -10, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="name" tick={{ fill: CHART_COLORS.muted }} fontSize={10} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: CHART_COLORS.muted }} fontSize={10} axisLine={false} tickLine={false} />
          <Tooltip 
             contentStyle={CHART_TOOLTIP_STYLE}
             cursor={{ fill: 'rgba(255,255,255,0.05)' }}
          />
          <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }}/>
          <Bar dataKey="clicks" fill={CHART_COLORS.primary} name="Clicks" radius={[4, 4, 0, 0]} barSize={20} />
          <Bar dataKey="conversions" fill={CHART_COLORS.secondary} name="Conversiones" radius={[4, 4, 0, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CampaignBarChart;
