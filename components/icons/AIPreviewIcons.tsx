
import React from 'react';

export const SparklesIcon = ({ size = 24 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
    <path d="M5 3l.765 2.324a.8.8 0 00.51.51L8.6 6.6 6.275 7.365a.8.8 0 00-.51.51L5 10.2l-.765-2.324a.8.8 0 00-.51-.51L1.4 6.6l2.325-.765a.8.8 0 00.51-.51L5 3z" />
  </svg>
);
