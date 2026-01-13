
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { revenueData } from '../../data/mockData';
import { CHART_TOOLTIP_STYLE, CHART_COLORS } from './ChartUtils';

const RevenueLineChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart
          data={revenueData}
          margin={{
            top: 5, right: 20, left: -10, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: CHART_COLORS.muted }} fontSize={10} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: CHART_COLORS.muted }} fontSize={10} axisLine={false} tickLine={false} />
          <Tooltip 
             contentStyle={CHART_TOOLTIP_STYLE}
             itemStyle={{ color: '#d1d5db' }}
          />
          <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }}/>
          <Line 
            type="monotone" 
            dataKey="revenue" 
            name="Ingresos ($)" 
            stroke={CHART_COLORS.primary} 
            strokeWidth={3} 
            dot={{ r: 4, fill: CHART_COLORS.primary, strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 0 }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueLineChart;