import React, { useState } from 'react';
import { PharmacyProvider } from './context/PharmacyContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ToastContainer from './components/Toast';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import Suppliers from './pages/Suppliers';
import Patients from './pages/Patients';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import './App.css';

const Layout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard />;
      case 'inventory':
        return <Inventory />;
      case 'sales':
        return <Sales />;
      case 'suppliers':
        return <Suppliers />;
      case 'patients':
        return <Patients />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default: 
        return (
          <div className="placeholder-page empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64" style={{ color: 'var(--border-color)', marginBottom: '16px' }}>
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
            </svg>
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} under construction</h2>
            <p>This module is currently being built.</p>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="main-wrapper">
        <Topbar activeTab={activeTab} />
        <main className="main-content animate-fade-in" key={activeTab}>
          {renderPage()}
        </main>
      </div>
      
      <ToastContainer />
    </div>
  );
};

export const App = () => {
  return (
    <PharmacyProvider>
      <Layout />
    </PharmacyProvider>
  );
};

export default App;
