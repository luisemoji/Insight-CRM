import React from 'react';

interface PlaceholderProps {
  title: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] bg-gray-900/50 border border-gray-800 rounded-xl shadow-lg text-center p-8">
      <h2 className="text-3xl font-bold font-heading text-white mb-2">{title}</h2>
      <p className="text-lg text-gray-400">Esta sección está en construcción.</p>
      <p className="text-gray-500 mt-1">Vuelve pronto para ver las nuevas funcionalidades.</p>
    </div>
  );
};

export default Placeholder;