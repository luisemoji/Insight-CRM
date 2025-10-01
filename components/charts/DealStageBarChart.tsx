import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dealStageData } from '../../data/mockData';

const DealStageBarChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={dealStageData}
          layout="vertical"
          margin={{
            top: 5, right: 20, left: 10, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis type="number" tick={{ fill: '#9ca3af' }} fontSize={12} />
          <YAxis dataKey="stage" type="category" tick={{ fill: '#9ca3af' }} fontSize={12} width={80} />
          <Tooltip 
             contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.8)', 
              borderColor: '#374151',
              borderRadius: '0.5rem'
            }}
            labelStyle={{ color: '#d1d5db' }}
          />
          <Bar dataKey="count" fill="#0891b2" name="Nº de Tratos" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DealStageBarChart;