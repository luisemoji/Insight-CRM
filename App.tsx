import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Analytics from './components/Analytics';
import Customers from './components/Customers';
import Placeholder from './components/Placeholder';

export type Page = 'Dashboard' | 'Analytics' | 'Customers' | 'Settings';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');

  const renderContent = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Analytics':
        return <Analytics />;
      case 'Customers':
        return <Customers />;
      case 'Settings':
        return <Placeholder title="Settings" />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-950 text-gray-300 font-sans">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto p-4 sm:p-6">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm border-t border-gray-800 mt-8">
        <div className="flex justify-center space-x-6 mb-2">
            <a href="/" className="hover:text-cyan-400 transition-colors">Inicio</a>
            <a href="/CHANGELOG.md" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Changelog</a>
            <a href="/TECHNICAL_DOCUMENTATION.md" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Documentación</a>
        </div>
        <p>&copy; {new Date().getFullYear()} CRM Dashboard Pro. Built for Luis Angel Maciel.</p>
      </footer>
    </div>
  );
}

export default App;