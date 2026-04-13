import React from 'react';
import { Shield, LayoutDashboard, Search, History } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', icon: Shield, label: 'SafeGuard' },
    { id: 'scanners', icon: Search, label: 'Scanners' },
    { id: 'dashboard', icon: LayoutDashboard, label: 'Command Center' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 100,
      background: 'rgba(5, 5, 5, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            background: 'var(--accent-gold)', 
            padding: '8px', 
            borderRadius: '10px',
            boxShadow: '0 0 15px var(--accent-gold-glow)'
          }}>
            <Shield size={24} color="black" />
          </div>
          <h2 style={{ fontSize: '1.4rem', letterSpacing: '-0.5px' }}>
            CYBER<span style={{ color: 'var(--accent-gold)' }}>SHIELD</span>
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '32px' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activeTab === item.id ? 'var(--accent-gold)' : 'var(--text-dim)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                padding: '8px 0',
                borderBottom: `2px solid ${activeTab === item.id ? 'var(--accent-gold)' : 'transparent'}`
              }}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="status-badge status-safe" style={{ fontSize: '0.7rem' }}>System Active</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
