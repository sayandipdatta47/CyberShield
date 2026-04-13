import React from 'react';
import { Shield, Lock, ExternalLink, X, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const ShieldView = ({ url, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: '#050505',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Top Protection Bar */}
      <div style={{
        padding: '12px 24px',
        background: 'var(--bg-charcoal)',
        borderBottom: '2px solid var(--accent-gold)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)' }}>
            <Shield size={20} />
            <span style={{ fontWeight: '800', letterSpacing: '1px', fontSize: '0.85rem' }}>CYBERSHIELD SANDBOX</span>
          </div>
          
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '6px 16px', 
            borderRadius: '8px',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minWidth: '400px'
          }}>
            <Lock size={14} color="var(--safe-green)" />
            <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {url}
            </span>
            <div className="status-badge status-safe" style={{ fontSize: '0.65rem' }}>Encrypted Content</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="cyber-btn secondary" style={{ padding: '8px 16px', fontSize: '0.8rem' }} onClick={() => window.open(url, '_blank')}>
            <ExternalLink size={14} /> Bypass Shield
          </button>
          <button className="cyber-btn" style={{ padding: '8px 16px', fontSize: '0.8rem', background: 'var(--threat-red)', color: 'white' }} onClick={onClose}>
            <X size={14} /> Terminate Session
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          background: 'linear-gradient(180deg, #0a0a0a 0%, #050505 100%)'
        }}>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ 
              maxWidth: '600px', 
              textAlign: 'center',
              padding: '60px',
              borderRadius: '24px',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              boxShadow: '0 0 100px rgba(0,0,0,0.8)'
            }}
          >
            <div style={{ 
              width: '80px', height: '80px', background: 'rgba(245, 158, 11, 0.1)',
              borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px', border: '1px solid var(--accent-gold)'
            }}>
              <ShieldCheck size={40} color="var(--accent-gold)" />
            </div>
            
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Active Session Protected</h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', marginBottom: '32px' }}>
              CyberShield has isolated this URL inside a virtual sandbox. Your local credentials, cookies, and system files are now invisible to the destination server.
            </p>

            <div style={{ 
              background: 'rgba(239, 68, 68, 0.05)', 
              borderLeft: '4px solid var(--threat-red)',
              padding: '16px',
              textAlign: 'left',
              marginBottom: '32px'
            }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', color: 'var(--threat-red)', fontWeight: '700', marginBottom: '8px' }}>
                <AlertTriangle size={18} />
                SECURITY ADVISORY
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main opacity-0.8)' }}>
                Entering sensitive data (passwords, credit cards) is still monitored by the sandbox and will be blocked if an exfiltration attempt is detected.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--glass)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Lock size={18} color="var(--accent-gold)" />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>JS Isolation</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--glass)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={18} color="var(--accent-gold)" />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>DOM Masking</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--glass)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ExternalLink size={18} color="var(--accent-gold)" />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Traffic Analysis</span>
              </div>
            </div>
          </motion.div>

          <footer style={{ marginTop: 'auto', padding: '40px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            <div className="mono">STREAMING SECURE PAYLOAD FROM CYBERSHIELD EDGE NODES...</div>
          </footer>
        </div>
        
        {/* Animated grid lines background */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px',
          zIndex: -1
        }} />
      </div>
    </motion.div>
  );
};

export default ShieldView;
