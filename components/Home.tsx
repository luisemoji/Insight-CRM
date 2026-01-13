
import React from 'react';
import { SparklesIcon } from './icons/AIPreviewIcons';
import { TargetIcon, DollarSignIcon, BarChartIcon, UsersIcon } from './icons/ChartIcons';

interface HomeProps {
  onNavigate: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const benefits = [
    {
      title: 'Toma de Decisiones basada en Datos',
      description: 'Visualiza el rendimiento de tus ventas en tiempo real con gráficos interactivos y métricas precisas.',
      icon: <BarChartIcon />,
      color: 'bg-cyan-500/20 text-cyan-400'
    },
    {
      title: 'Estrategias impulsadas por IA',
      description: 'Aprovecha el poder de Gemini 3 para recibir recomendaciones estratégicas personalizadas basadas en tu embudo de ventas.',
      icon: <SparklesIcon />,
      color: 'bg-purple-500/20 text-purple-400'
    },
    {
      title: 'Gestión Eficiente de Clientes',
      description: 'Centraliza toda la información de tus leads y clientes activos para un seguimiento impecable.',
      icon: <UsersIcon />,
      color: 'bg-teal-500/20 text-teal-400'
    },
    {
      title: 'Optimización de Campañas',
      description: 'Monitoriza el ROI de tus campañas de marketing y ajusta tus esfuerzos donde realmente hay conversión.',
      icon: <TargetIcon />,
      color: 'bg-green-500/20 text-green-400'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-20 py-10 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white leading-tight">
          Eleva tu Estrategia de Ventas al <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">Siguiente Nivel</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          CRM Dashboard Pro es la herramienta definitiva para directivos y equipos de ventas que buscan claridad, agilidad y resultados impulsados por inteligencia artificial.
        </p>
        <div className="pt-8">
          <button 
            onClick={onNavigate}
            className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-900/20"
          >
            Ir al Dashboard Principal
          </button>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {benefits.map((benefit, index) => (
          <div 
            key={index} 
            className="bg-gray-900/40 border border-gray-800 p-8 rounded-2xl hover:border-gray-700 transition-all group animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${benefit.color} group-hover:scale-110 transition-transform`}>
              {benefit.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-heading">{benefit.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              {benefit.description}
            </p>
          </div>
        ))}
      </section>

      {/* Feature Highlight */}
      <section className="bg-gray-900/60 rounded-3xl p-8 md:p-12 border border-cyan-500/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <SparklesIcon size={200} />
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white font-heading">¿Por qué elegirnos?</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="mt-1 text-cyan-400"><DollarSignIcon /></div>
                <div>
                  <h4 className="font-bold text-gray-200">Maximiza tu ROI</h4>
                  <p className="text-gray-400 text-sm">Identifica rápidamente qué canales generan ingresos reales y cuáles necesitan ajustes.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-1 text-cyan-400"><TargetIcon /></div>
                <div>
                  <h4 className="font-bold text-gray-200">Enfoque en Resultados</h4>
                  <p className="text-gray-400 text-sm">Elimina el ruido y enfócate en los indicadores clave que mueven la aguja de tu negocio.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 shadow-2xl">
            <div className="flex items-center space-x-2 mb-4 text-cyan-500">
               <SparklesIcon size={16} />
               <span className="text-xs font-bold uppercase">Vista previa de Insights</span>
            </div>
            <div className="space-y-3">
              <div className="h-2 bg-gray-800 rounded w-full"></div>
              <div className="h-2 bg-gray-800 rounded w-5/6"></div>
              <div className="h-2 bg-gray-800 rounded w-4/6"></div>
              <p className="text-xs text-cyan-400 italic pt-2">"Tus leads de Búsqueda Orgánica tienen un 20% más de probabilidad de cierre..."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
