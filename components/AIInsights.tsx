
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { SparklesIcon } from './icons/AIPreviewIcons';
import { salesFunnelData, leadSourceData, campaignPerformanceData } from '../data/mockData';

const AIInsights: React.FC = () => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analiza estos datos de un CRM y dame una recomendación estratégica corta (máximo 3 frases) para mejorar las ventas este mes. 
      Datos:
      - Embudo: ${JSON.stringify(salesFunnelData)}
      - Fuentes: ${JSON.stringify(leadSourceData)}
      - Campañas: ${JSON.stringify(campaignPerformanceData)}
      Habla de forma profesional, directa y motivadora en español.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setInsight(response.text || 'No se pudieron generar insights en este momento.');
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      setInsight('Error al conectar con el motor de IA. Por favor, verifica tu conexión.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateInsight();
  }, []);

  return (
    <div className="flex flex-col h-full justify-between space-y-4 animate-fade-in">
      <div className="bg-cyan-500/5 border border-cyan-500/10 rounded-xl p-5 relative overflow-hidden group">
        <div className={`absolute top-0 right-0 p-3 text-cyan-500 transition-opacity duration-500 ${loading ? 'opacity-40 animate-pulse' : 'opacity-10 group-hover:opacity-20'}`}>
          <SparklesIcon size={48} />
        </div>
        
        {loading ? (
          <div className="space-y-3">
            <div className="h-3 bg-gray-800 rounded-full w-3/4 animate-pulse"></div>
            <div className="h-3 bg-gray-800 rounded-full w-5/6 animate-pulse delay-75"></div>
            <div className="h-3 bg-gray-800 rounded-full w-1/2 animate-pulse delay-150"></div>
          </div>
        ) : (
          <div className="relative z-10">
            <p className="text-gray-300 text-sm leading-relaxed font-medium italic">
              <span className="text-cyan-400 text-lg mr-1 inline-block transform -translate-y-1">"</span>
              {insight}
              <span className="text-cyan-400 text-lg ml-1 inline-block transform translate-y-1">"</span>
            </p>
          </div>
        )}
      </div>
      
      <button 
        onClick={generateInsight}
        disabled={loading}
        className="group relative flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-cyan-500/50 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100"
      >
        <div className={`text-cyan-400 ${loading ? 'animate-spin' : 'group-hover:animate-bounce'}`}>
          <SparklesIcon size={16} />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-cyan-400 transition-colors">
          {loading ? 'Analizando Datos...' : 'Refrescar Análisis IA'}
        </span>
      </button>
    </div>
  );
};

export default AIInsights;