import React, { useState } from 'react';
import { Link2, FileText, ImageIcon, Search, ShieldAlert, ShieldCheck, AlertTriangle, Shield } from 'lucide-react';
import { analyzeURL, analyzeText, analyzeImage } from '../utils/phishingEngine';
import { useScanning } from '../context/ScanningContext';
import { motion, AnimatePresence } from 'framer-motion';

const ScannerModule = () => {
  const [type, setType] = useState('url'); // 'url', 'text', 'image'
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const { addScan } = useScanning();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async (e) => {
    if (e) e.preventDefault();
    if (!input && !imagePreview && type !== 'image') return;

    setIsLoading(true);
    setResult(null);

    let scanResult;
    try {
      if (type === 'url') {
        // Attempt to call Django AI Backend
        try {
          const response = await fetch("http://localhost:8000/api/scan/url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: input })
          });
          if (response.ok) {
            scanResult = await response.json();
          } else {
            throw new Error("Backend error");
          }
        } catch (apiErr) {
          console.warn("AI Backend unreachable, falling back to local rules engine.");
          scanResult = analyzeURL(input);
        }
      } else if (type === 'text') {
        scanResult = analyzeText(input);
      } else if (type === 'image') {
        scanResult = await analyzeImage(imagePreview);
      }

      setResult(scanResult);
      addScan(type, input || 'Uploaded Image Scan', scanResult);
    } catch (error) {
      console.error("Scan processing error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (cls) => {
    if (cls === 'Safe') return <ShieldCheck className="text-safe-green" size={48} />;
    if (cls === 'Suspicious') return <AlertTriangle className="text-suspicious-orange" size={48} />;
    return <ShieldAlert className="text-threat-red" size={48} />;
  };

  return (
    <div className="scanner-container" style={{ maxWidth: '800px', margin: '40px auto' }}>
      <div className="cyber-card" style={{ padding: '0' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {[
            { id: 'url', icon: Link2, label: 'URL Scanner' },
            { id: 'text', icon: FileText, label: 'Email / Text' },
            { id: 'image', icon: ImageIcon, label: 'OCR Image' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setType(tab.id); setResult(null); setInput(''); }}
              style={{
                flex: 1,
                padding: '20px',
                background: type === tab.id ? 'var(--glass)' : 'transparent',
                border: 'none',
                color: type === tab.id ? 'var(--accent-gold)' : 'var(--text-dim)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '40px' }} className={isLoading ? 'scanner-overlay' : ''}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>
            {type === 'url' ? 'Check for Malicious Links' : 
             type === 'text' ? 'Analyze Email for Social Engineering' : 
             'Extract and Verify Text from Images'}
          </h3>

          <form onSubmit={handleScan}>
            {type !== 'image' ? (
              <div style={{ position: 'relative' }}>
                {type === 'url' ? (
                  <input
                    type="text"
                    placeholder="https://suspicious-site.com/login"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border)',
                      padding: '18px 24px',
                      borderRadius: '12px',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                  />
                ) : (
                  <textarea
                    placeholder="Paste the email content or message here..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={{
                      width: '100%',
                      minHeight: '150px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border)',
                      padding: '18px 24px',
                      borderRadius: '12px',
                      color: 'white',
                      fontSize: '1rem',
                      outline: 'none',
                      resize: 'vertical'
                    }}
                  />
                )}
              </div>
            ) : (
              <div style={{ position: 'relative' }}>
                {!imagePreview ? (
                  <label style={{
                    border: '2px dashed var(--border)',
                    borderRadius: '12px',
                    padding: '40px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    display: 'block'
                  }}>
                    <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
                    <ImageIcon size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
                    <p style={{ color: 'var(--text-dim)' }}>Click to upload screenshot or drag & drop</p>
                    <small style={{ color: 'var(--accent-gold)', marginTop: '8px', display: 'block' }}>Simulation: Scanning OCR for phishing signatures</small>
                  </label>
                ) : (
                  <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                     <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', background: '#000' }} />
                     <button 
                        onClick={() => setImagePreview(null)}
                        style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' }}
                     >✕</button>
                  </div>
                )}
              </div>
            )}

            <button className="cyber-btn" style={{ width: '100%', marginTop: '24px', justifyContent: 'center' }} disabled={isLoading || (type === 'image' && !imagePreview && !isLoading)}>
              {isLoading ? 'Processing Intelligence...' : 'Start Deep Scan'}
              {!isLoading && <Search size={18} />}
            </button>

          </form>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="cyber-card"
            style={{ marginTop: '30px', background: 'var(--bg-card)' }}
          >
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', flex: '0 0 200px' }}>
                <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto' }}>
                  {/* Gauge Simulation */}
                  <svg width="150" height="150" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <circle 
                      cx="50" cy="50" r="45" fill="none" 
                      stroke={result.score > 70 ? 'var(--threat-red)' : result.score > 35 ? 'var(--suspicious-orange)' : 'var(--safe-green)'} 
                      strokeWidth="8" 
                      strokeDasharray={`${result.score * 2.82} 282`}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div style={{ 
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                  }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit' }}>{result.score}</span>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '-5px' }}>RISK SCORE</div>
                  </div>
                </div>
                <div className={`status-badge status-${result.classification.toLowerCase()}`} style={{ marginTop: '16px', display: 'inline-block' }}>
                  {result.classification}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--accent-gold)' }}>Detection Insights</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                  {result.reasons.map((reason, idx) => (
                    <li key={idx} style={{ 
                      fontSize: '0.95rem', display: 'flex', gap: '10px', alignItems: 'center',
                      background: 'rgba(255,255,255,0.02)', padding: '10px 15px', borderRadius: '8px',
                      borderLeft: `3px solid ${result.score > 35 ? 'var(--threat-red)' : 'var(--safe-green)'}`
                    }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-gold)' }} />
                      {reason}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    className="cyber-btn" 
                    style={{ flex: 1, padding: '10px' }}
                    onClick={() => window.dispatchEvent(new CustomEvent('open-shield', { detail: { url: input || "https://sandbox.cybershield.io" } }))}
                  >
                    <Shield size={16} /> Access via Shield
                  </button>
                  <button className="cyber-btn secondary" style={{ padding: '10px' }}>
                    <AlertTriangle size={16} /> Report
                  </button>
                </div>
              </div>

            </div>

            {result.extractedText && (
              <div style={{ marginTop: '24px', padding: '15px', background: 'black', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <small style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '5px' }}>EXTRACTED TEXT:</small>
                <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>"{result.extractedText}"</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ScannerModule;
