import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { campaignPerformanceData } from '../../data/mockData';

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
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" tick={{ fill: '#9ca3af' }} fontSize={12} />
          <YAxis tick={{ fill: '#9ca3af' }} fontSize={12} />
          <Tooltip 
             contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.8)', 
              borderColor: '#374151',
              borderRadius: '0.5rem'
            }}
            labelStyle={{ color: '#d1d5db' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }}/>
          <Bar dataKey="clicks" fill="#0891b2" name="Clicks" />
          <Bar dataKey="conversions" fill="#2dd4bf" name="Conversiones" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CampaignBarChart;