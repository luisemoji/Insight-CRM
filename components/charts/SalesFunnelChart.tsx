
import React from 'react';
import { FunnelChart, Tooltip, Funnel, LabelList, ResponsiveContainer } from 'recharts';
import { salesFunnelData } from '../../data/mockData';
import { CHART_TOOLTIP_STYLE } from './ChartUtils';

const SalesFunnelChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <FunnelChart>
          <Tooltip 
            contentStyle={CHART_TOOLTIP_STYLE}
            itemStyle={{ color: '#d1d5db' }}
          />
          <Funnel
            dataKey="value"
            data={salesFunnelData}
            isAnimationActive
            stroke="none"
          >
            <LabelList position="right" fill="#9ca3af" stroke="none" dataKey="name" fontSize={11} />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesFunnelChart;