import React from 'react';
import { FunnelChart, Tooltip, Funnel, LabelList, ResponsiveContainer } from 'recharts';
import { salesFunnelData } from '../../data/mockData';

const SalesFunnelChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <FunnelChart>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.8)', 
              borderColor: '#374151',
              borderRadius: '0.5rem'
            }}
            labelStyle={{ color: '#d1d5db' }}
          />
          <Funnel
            dataKey="value"
            data={salesFunnelData}
            isAnimationActive
          >
            <LabelList position="right" fill="#fff" stroke="none" dataKey="name" />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesFunnelChart;