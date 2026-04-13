import React from 'react';
import { ShieldCheck, ShieldAlert, Cpu, Lock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onStart }) => {
  return (
    <div style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      padding: '100px 24px'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'rgba(245, 158, 11, 0.1)',
          padding: '10px 20px',
          borderRadius: '100px',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          color: 'var(--accent-gold)',
          fontSize: '0.85rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <Zap size={14} /> Next-Gen Phishing Intelligence
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
          fontFamily: 'Outfit', 
          lineHeight: 1.1,
          marginBottom: '24px',
          maxWidth: '900px'
        }}
      >
        Armor Your Digital <span style={{ color: 'var(--accent-gold)' }}>Perimeter</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-dim)', 
          maxWidth: '650px',
          marginBottom: '40px'
        }}
      >
        CyberShield uses rule-based analysis and neural intelligence simulation to detect phishing threats in links, emails, and images before they strike.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ display: 'flex', gap: '16px' }}
      >
        <button className="cyber-btn" style={{ padding: '16px 40px', fontSize: '1rem' }} onClick={onStart}>
          Initialize Scanner
        </button>
        <button className="cyber-btn secondary" style={{ padding: '16px 40px', fontSize: '1rem' }}>
          API Documentation
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{ 
          marginTop: '80px', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '40px',
          width: '100%',
          maxWidth: '800px'
        }}
      >
        {[
          { icon: Lock, title: 'Secure', desc: 'Enterprise-grade encryption' },
          { icon: Cpu, title: 'AI Driven', desc: 'Hybrid risk scoring' },
          { icon: ShieldCheck, title: 'Real-time', desc: 'Instant threat response' }
        ].map((feat, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: 'var(--accent-gold)', marginBottom: '8px' }}>
              <feat.icon size={24} />
            </div>
            <h4 style={{ fontSize: '1rem' }}>{feat.title}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{feat.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Hero;
