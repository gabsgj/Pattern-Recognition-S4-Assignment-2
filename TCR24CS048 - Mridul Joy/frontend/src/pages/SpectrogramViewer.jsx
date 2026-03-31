import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'

const FeatureCard = ({ icon, title, desc }) => (
  <div style={{
    display: 'flex', gap: 14,
    background: 'rgba(0,212,255,0.03)',
    border: '1px solid rgba(0,212,255,0.1)',
    borderRadius: 12, padding: '16px 18px',
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: 9, background: 'rgba(0,212,255,0.1)',
      border: '1px solid rgba(0,212,255,0.2)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexShrink: 0, fontSize: 16,
    }}>
      {icon}
    </div>
    <div>
      <p style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0', marginBottom: 4 }}>{title}</p>
      <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.6 }}>{desc}</p>
    </div>
  </div>
)

const InfoRow = ({ label, value }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 0', borderBottom: '1px solid rgba(99,179,237,0.07)',
  }}>
    <span style={{ fontSize: 13, color: '#94a3b8' }}>{label}</span>
    <span style={{ fontSize: 13, fontWeight: 600, color: '#00d4ff', fontFamily: 'JetBrains Mono,monospace' }}>{value}</span>
  </div>
)

const SpectrogramViewer = () => {
  const { setCurrentPage, fetchEvaluation, isLoading, error } = useStore()

  useEffect(() => {
    setCurrentPage('spectrograms')
    fetchEvaluation().catch(() => {})
  }, [setCurrentPage, fetchEvaluation])

  if (isLoading) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header">
        <h1 className="page-title">Spectrogram Viewer</h1>
        <p className="page-subtitle">Time-frequency analysis of stock price movements</p>
      </div>
      <div className="card-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 56 }}>
        <div className="spinner" /><span style={{ color: '#94a3b8' }}>Loading spectrogram data…</span>
      </div>
    </motion.div>
  )

  if (error) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header">
        <h1 className="page-title">Spectrogram Viewer</h1>
      </div>
      <div className="card-glass" style={{ border: '1px solid rgba(251,113,133,0.2)', textAlign: 'center', padding: 48 }}>
        <p style={{ color: '#fb7185', fontWeight: 600, marginBottom: 8 }}>Error loading spectrograms</p>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>{error}</p>
      </div>
    </motion.div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      <div className="page-header">
        <h1 className="page-title">Spectrogram Viewer</h1>
        <p className="page-subtitle">Time-frequency analysis of stock price movements via STFT</p>
      </div>

      {/* Spec info */}
      <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.12)' }}>
        <p className="section-title">Tensor Specifications</p>
        <div>
          <InfoRow label="Shape (C × F × T)"      value="5 × 128 × 18" />
          <InfoRow label="Input Features"          value="Open · High · Low · Close · Volume" />
          <InfoRow label="Window Length"            value="20 Trading Days" />
          <InfoRow label="Hop Size"                 value="2 Trading Days" />
          <InfoRow label="Frequency Bins"           value="128 (STFT)" />
          <InfoRow label="Time Windows"             value="18 per sample" />
        </div>
      </div>

      {/* Features */}
      <div>
        <p className="section-title">Visualization Capabilities</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
          <FeatureCard icon="📡" title="Time-Frequency Analysis" desc="Spectrograms reveal signal power across time and frequency domains simultaneously." />
          <FeatureCard icon="🎛"  title="Multi-Channel Support"  desc="All 5 OHLCV channels are processed independently and fed into the CNN." />
          <FeatureCard icon="🔍" title="Pattern Recognition"     desc="The CNN learns recurring frequency patterns that precede specific price movements." />
          <FeatureCard icon="⏱"  title="Temporal Windows"       desc="18 overlapping windows capture both short and medium-term market dynamics." />
        </div>
      </div>

      {/* Note */}
      <div style={{
        background: 'rgba(251,191,36,0.05)',
        border: '1px solid rgba(251,191,36,0.2)',
        borderRadius: 12, padding: '18px 22px',
        display: 'flex', gap: 14, alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>⚠️</span>
        <div>
          <p style={{ fontWeight: 700, color: '#fbbf24', fontSize: 13, marginBottom: 6 }}>Visualization Note</p>
          <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7 }}>
            Detailed spectrogram heatmap images are generated during model training and stored in the output directory. Live in-browser 2D/3D rendering of the full tensor is planned for a future release.
          </p>
        </div>
      </div>

      {/* Educational Section */}
      <div className="card-glass" style={{ border: '2px solid rgba(0,212,255,0.2)', padding: '24px', background: 'rgba(0,212,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>📚</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#00d4ff' }}>Why Spectrograms for Stock Prediction?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Beyond Raw Prices</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>A spectrogram is like taking a fingerprint of price movements. Instead of just looking at closing prices, we look at patterns of how prices oscillate across different time scales simultaneously.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#34d399', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>What STFT Reveals</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Short-Time Fourier Transform breaks 20 trading days of OHLCV data into 128 frequency components × 18 time windows. This reveals hidden rhythms in price action that simple linear models miss.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#818cf8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Why Our CNN Works</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li>✓ CNNs excel at detecting visual patterns</li>
              <li>✓ Spectrogram = image of price patterns</li>
              <li>✓ CNN learns which patterns precede price jumps</li>
              <li>✓ More predictive power vs raw prices alone</li>
            </ul>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#fbbf24', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>The 5 Channels</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li>🔴 <strong>Close:</strong> Most predictive</li>
              <li>🟠 <strong>Volume:</strong> Shows momentum</li>
              <li>🟡 <strong>Open/High/Low:</strong> Capture volatility patterns</li>
              <li>✓ Combined = full market picture</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default SpectrogramViewer
