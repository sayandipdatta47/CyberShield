import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScannerModule from './components/ScannerModule';
import Dashboard from './components/Dashboard';
import ShieldView from './components/ShieldView';
import { ScanningProvider } from './context/ScanningContext';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [shieldUrl, setShieldUrl] = useState(null);

  React.useEffect(() => {
    const handleOpenShield = (e) => {
      setShieldUrl(e.detail.url);
    };
    window.addEventListener('open-shield', handleOpenShield);
    return () => window.removeEventListener('open-shield', handleOpenShield);
  }, []);

  return (
    <ScanningProvider>
      <div className="app-container">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Hero onStart={() => setActiveTab('scanners')} />
              </motion.div>
            )}

            {activeTab === 'scanners' && (
              <motion.div
                key="scanners"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                style={{ padding: '40px 24px' }}
              >
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <h1 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>Security Scanners</h1>
                  <p style={{ color: 'var(--text-dim)' }}>Select a module to begin deep packet and content inspection</p>
                </div>
                <ScannerModule />
              </motion.div>
            )}

            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Dashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer style={{ 
          padding: '40px 24px', 
          textAlign: 'center', 
          borderTop: '1px solid var(--border)',
          marginTop: '60px',
          color: 'var(--text-dim)',
          fontSize: '0.9rem'
        }}>
          <p>© 2026 CYBERSHIELD PLATFORM. SECURING THE FRONTIER.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '16px' }}>
            <a href="#" style={{ color: 'var(--text-dim)', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--text-dim)', textDecoration: 'none' }}>Security Disclosure</a>
            <a href="#" style={{ color: 'var(--text-dim)', textDecoration: 'none' }}>System Status</a>
          </div>
        </footer>

        <GlobalShield url={shieldUrl} onClose={() => setShieldUrl(null)} />
      </div>
    </ScanningProvider>
  );
}

const GlobalShield = ({ url, onClose }) => {
  return (
    <AnimatePresence>
      {url && <ShieldView url={url} onClose={onClose} />}
    </AnimatePresence>
  );
}


export default App;
