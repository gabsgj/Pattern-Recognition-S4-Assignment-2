import React from 'react'

const Footer = () => {
  const features = [
    '5-day ahead price predictions',
    'Real-time spectrogram analysis',
    'Multi-stock OHLCV processing',
    'CNN pattern recognition',
    'Comprehensive error metrics',
    'Model comparison tools',
  ]

  return (
    <footer style={{
      background: 'rgba(8, 13, 26, 0.92)',
      borderTop: '1px solid rgba(99,179,237,0.1)',
      marginTop: 'auto',
    }}>
      {/* Top glow */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg,transparent,rgba(0,212,255,0.3),rgba(167,139,250,0.3),transparent)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div style={{
                width: 36, height: 36,
                background: 'linear-gradient(135deg,#00d4ff,#818cf8)',
                borderRadius: 9,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 900, color: '#080d1a', letterSpacing: '-0.02em',
              }}>CNN</div>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0' }}>Financial CNN</span>
            </div>
            <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
              Advanced deep learning for stock price prediction — converting time-series data into STFT spectrograms processed by convolutional neural networks.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <span className="badge badge-cyan">
                <span className="status-dot online" />
                API Live
              </span>
              <span className="badge badge-green">v1.0</span>
            </div>
          </div>

          {/* Features */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 16 }}>
              Capabilities
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {features.map((f, i) => (
                <li key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontSize: 13, color: '#94a3b8', marginBottom: 8,
                }}>
                  <span style={{ color: '#00d4ff', fontSize: 10 }}>▶</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 16 }}>
              Technology Stack
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['React 18', 'Vite', 'Zustand', 'Recharts', 'Framer Motion', 'Python', 'FastAPI', 'PyTorch', 'STFT / CNN'].map(t => (
                <span key={t} style={{
                  padding: '4px 10px', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)', borderRadius: 999,
                  fontSize: 11, color: '#94a3b8', fontWeight: 500,
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: 36, paddingTop: 20,
          borderTop: '1px solid rgba(99,179,237,0.08)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12,
        }}>
          <p style={{ fontSize: 12, color: '#8b9cb8' }}>
            © {new Date().getFullYear()} Financial CNN Forecasting — All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: '#8b9cb8' }}>
            Built with React · PyTorch · FastAPI
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
