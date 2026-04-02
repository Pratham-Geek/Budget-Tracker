import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppState } from './hooks/useAppState';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Goals from './components/Goals';
import Settings from './components/Settings';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const { 
    transactions, goals, settings, totals, balance,
    addTransaction, deleteTransaction, updateSettings, addGoal 
  } = useAppState(user?.email);

  const [currentView, setCurrentView] = useState('dashboard');

  // Cursor Glow Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <Dashboard totals={totals} balance={balance} transactions={transactions} goals={goals} onAddTransaction={addTransaction} />;
      case 'transactions': return <Transactions transactions={transactions} onDelete={deleteTransaction} />;
      case 'goals': return <Goals goals={goals} onAddGoal={addGoal} />;
      case 'settings': return <Settings settings={settings} onUpdate={updateSettings} />;
      default: return <Dashboard totals={totals} balance={balance} transactions={transactions} goals={goals} onAddTransaction={addTransaction} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        currentView={currentView} 
        onSwitch={setCurrentView} 
        user={settings}
        onLogout={() => setUser(null)}
      />
      
      <main className="main-content" style={{ position: 'relative', minWidth: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ width: '100%' }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
