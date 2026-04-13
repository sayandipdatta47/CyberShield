import React from 'react';
import { useScanning } from '../context/ScanningContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Shield, AlertTriangle, CheckCircle, Flame, Clock, Trash2 } from 'lucide-react';

const Dashboard = () => {
  const { history, stats, clearHistory } = useScanning();

  const chartData = [
    { name: 'Safe', value: stats.safe, color: 'var(--safe-green)' },
    { name: 'Suspicious', value: stats.suspicious, color: 'var(--suspicious-orange)' },
    { name: 'Phishing', value: stats.phishing, color: 'var(--threat-red)' }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Command Center</h1>
          <p style={{ color: 'var(--text-dim)' }}>Real-time threat intelligence and scan analytics</p>
        </div>
        <button className="cyber-btn secondary" onClick={clearHistory}>
          <Trash2 size={16} /> Clear Logs
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {[
          { label: 'Total Scans', value: stats.total, icon: Shield, color: 'var(--accent-gold)' },
          { label: 'Threats Blocked', value: stats.phishing, icon: Flame, color: 'var(--threat-red)' },
          { label: 'Suspicious', value: stats.suspicious, icon: AlertTriangle, color: 'var(--suspicious-orange)' },
          { label: 'Safe Verified', value: stats.safe, icon: CheckCircle, color: 'var(--safe-green)' }
        ].map((stat, i) => (
          <div key={i} className="cyber-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '8px' }}>{stat.label}</p>
                <h3 style={{ fontSize: '2rem' }}>{stat.value}</h3>
              </div>
              <div style={{ background: `${stat.color}15`, padding: '10px', borderRadius: '12px' }}>
                <stat.icon color={stat.color} size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px', marginBottom: '40px' }}>
        <div className="cyber-card">
          <h3 style={{ marginBottom: '24px' }}>Threat Distribution</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="var(--text-dim)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="cyber-card">
          <h3 style={{ marginBottom: '24px' }}>Scan Composition</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="cyber-card">
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Clock size={20} /> Recent Intelligence Logs
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-dim)' }}>
                <th style={{ padding: '16px', fontSize: '0.85rem' }}>TYPE</th>
                <th style={{ padding: '16px', fontSize: '0.85rem' }}>TARGET</th>
                <th style={{ padding: '16px', fontSize: '0.85rem' }}>SCORE</th>
                <th style={{ padding: '16px', fontSize: '0.85rem' }}>STATUS</th>
                <th style={{ padding: '16px', fontSize: '0.85rem' }}>TIME</th>
              </tr>
            </thead>
            <tbody>
              {history.length > 0 ? history.map((scan) => (
                <tr key={scan.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s' }}>
                  <td style={{ padding: '16px', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent-gold)' }}>
                    {scan.type}
                  </td>
                  <td style={{ padding: '16px', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {scan.input}
                  </td>
                  <td style={{ padding: '16px', fontFamily: 'JetBrains Mono', fontWeight: '600' }}>
                    {scan.score}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span className={`status-badge status-${scan.classification.toLowerCase()}`}>
                      {scan.classification}
                    </span>
                  </td>
                  <td style={{ padding: '16px', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                    {scan.timestamp}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>
                    No scan activity recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
