import React, { createContext, useContext, useState, useEffect } from 'react';

const ScanningContext = createContext();

export const ScanningProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('cs_scan_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState({
    total: 0,
    phishing: 0,
    suspicious: 0,
    safe: 0
  });

  useEffect(() => {
    localStorage.setItem('cs_scan_history', JSON.stringify(history));
    
    // Update stats
    const newStats = history.reduce((acc, item) => {
      acc.total++;
      if (item.classification === 'Phishing') acc.phishing++;
      else if (item.classification === 'Suspicious') acc.suspicious++;
      else acc.safe++;
      return acc;
    }, { total: 0, phishing: 0, suspicious: 0, safe: 0 });
    
    setStats(newStats);
  }, [history]);

  const addScan = (type, input, result) => {
    const newEntry = {
      id: Date.now(),
      type,
      input,
      ...result,
      timestamp: new Date().toLocaleTimeString()
    };
    setHistory(prev => [newEntry, ...prev].slice(0, 20)); // Keep last 20
    return newEntry;
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <ScanningContext.Provider value={{ history, stats, addScan, clearHistory }}>
      {children}
    </ScanningContext.Provider>
  );
};

export const useScanning = () => useContext(ScanningContext);
