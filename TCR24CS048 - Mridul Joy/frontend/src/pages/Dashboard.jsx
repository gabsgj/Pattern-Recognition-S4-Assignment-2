import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import useStore from '../store'

/* Reusable stat card ──────────────────────────────────── */
const MetricCard = ({ label, value, unit, gradient, icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="card-metric group"
    style={{ cursor: 'default' }}
  >
    {/* Accent line top */}
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 2,
      background: gradient, borderRadius: '12px 12px 0 0', opacity: 0.7,
    }} />

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
      <div style={{ fontSize: 24 }}>{icon}</div>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, fontWeight: 700, color: '#080d1a',
      }}>
        {unit}
      </div>
    </div>

    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 32, fontWeight: 700, color: '#e2e8f0', lineHeight: 1, marginBottom: 6 }}>
      {value}
    </div>
    <p className="metric-label">{label}</p>

    {/* Hover shimmer */}
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: 'none',
    }}>
      <div className="group-hover:animate-none" style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(135deg, transparent, ${gradient.includes('34,211') ? 'rgba(34,211,153,0.04)' : 'rgba(0,212,255,0.04)'})`,
      }} />
    </div>
  </motion.div>
)

const quickLinks = [
  { title: 'Training Curves',  path: '/training',     icon: '📈', desc: 'Loss & convergence charts', color: 'rgba(0,212,255,0.12)',  border: 'rgba(0,212,255,0.3)' },
  { title: 'Predictions',      path: '/predictions',  icon: '🎯', desc: 'Actual vs predicted prices', color: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.3)' },
  { title: 'Spectrograms',     path: '/spectrograms', icon: '🌊', desc: 'STFT frequency analysis',    color: 'rgba(167,139,250,0.12)',border: 'rgba(167,139,250,0.3)' },
  { title: 'Metrics',          path: '/metrics',      icon: '📊', desc: 'Evaluation statistics',      color: 'rgba(251,191,36,0.12)', border: 'rgba(251,191,36,0.3)' },
]

const Dashboard = () => {
  const { metrics, isTraining, trainingProgress, fetchMetrics, setCurrentPage, addTrainingRun } = useStore()
  const [previousTrainingState, setPreviousTrainingState] = useState(false)
  const [displayValues, setDisplayValues] = useState({ r2: '0.00', mae: '0.00', mape: '0.00', loss: '0.00000' })

  useEffect(() => { setCurrentPage('dashboard'); fetchMetrics() }, [setCurrentPage, fetchMetrics])

  useEffect(() => {
    // Check if we have actual metric data (not just empty structure)
    const hasNormalizedMetrics = metrics?.normalized_scale && 
                                 Object.keys(metrics.normalized_scale).length > 0
    const hasOriginalMetrics = metrics?.original_scale_inr && 
                               Object.keys(metrics.original_scale_inr).length > 0
    const shouldSave = previousTrainingState && !isTraining && (hasNormalizedMetrics || hasOriginalMetrics)
    
    // Debug logging for troubleshooting
    console.log('[Dashboard] Training state changed:', {
      previousTrainingState,
      isTraining,
      hasNormalizedMetrics,
      hasOriginalMetrics,
      normalizedScaleKeys: Object.keys(metrics?.normalized_scale || {}),
      originalScaleKeys: Object.keys(metrics?.original_scale_inr || {}),
      shouldSave
    })
    
    if (shouldSave) {
      console.log('✓ Training completed with metrics! Saving to comparison...')
      addTrainingRun()
    } else if (previousTrainingState && !isTraining) {
      console.warn('⚠️ Training completed but no metrics available. Check backend.')
    }
    
    setPreviousTrainingState(isTraining)
  }, [isTraining, metrics, addTrainingRun, previousTrainingState])

  useEffect(() => {
    const d = metrics.original_scale_inr || {}
    setDisplayValues({
      r2:   (d.r2 * 100 || 0).toFixed(2),
      mae:  (d.mae || 0).toFixed(2),
      mape: (d.mape || 0).toFixed(2),
      loss: (metrics.normalized_scale?.mse || 0).toFixed(5),
    })
  }, [metrics])

  const metricItems = [
    { label: 'Accuracy (R²)',    value: displayValues.r2,   unit: '%',  gradient: 'linear-gradient(135deg,#34d399,#059669)', icon: '✓',  delay: 0.1 },
    { label: 'Mean Abs Error',   value: displayValues.mae,  unit: '₹',  gradient: 'linear-gradient(135deg,#00d4ff,#0099c9)', icon: '±',  delay: 0.15 },
    { label: 'Accuracy (MAPE)',  value: displayValues.mape, unit: '%',  gradient: 'linear-gradient(135deg,#a78bfa,#7c3aed)', icon: '📉', delay: 0.2 },
    { label: 'Best Val Loss',    value: displayValues.loss, unit: 'MSE',gradient: 'linear-gradient(135deg,#f472b6,#db2777)', icon: '🎯', delay: 0.25 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="animate-pageEnter"
    >
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: 56, paddingTop: 16 }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div style={{ marginBottom: 16 }}>
            <span className="badge badge-cyan" style={{ fontSize: 11 }}>
              <span className="status-dot online" />
              System Active
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 900,
            letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16,
          }}>
            <span className="text-gradient">Financial CNN</span>
            <br />
            <span style={{ color: '#94a3b8', fontWeight: 700 }}>Forecasting Dashboard</span>
          </h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.1, duration: 0.6 }}
            style={{
              marginTop: 12,
              fontSize: 16,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #00d4ff, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.05em',
            }}
          >
            — By Mridul Joy
          </motion.div>
          <p style={{ fontSize: 17, color: '#94a3b8', maxWidth: 560, margin: '0 auto', marginTop: 12 }}>
            Deep learning stock prediction via STFT spectrograms and convolutional neural networks.
          </p>
        </motion.div>

        {/* Training status banner */}
        {isTraining && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              marginTop: 28, maxWidth: 440, marginLeft: 'auto', marginRight: 'auto',
              background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.3)',
              borderRadius: 12, padding: '16px 20px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="status-dot warning" />
              <span style={{ fontWeight: 700, color: '#fbbf24', fontSize: 14 }}>Training in Progress</span>
              <span style={{ marginLeft: 'auto', fontSize: 13, color: '#92400e', fontFamily: 'JetBrains Mono,monospace' }}>
                {trainingProgress}%
              </span>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${trainingProgress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 40 }}>
        {metricItems.map((m, i) => <MetricCard key={i} {...m} />)}
      </div>

      {/* Refresh button */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
        style={{ display: 'flex', justifyContent: 'center', marginBottom: 48 }}
      >
        <button
          className="btn-secondary"
          onClick={async () => { await useStore.getState().manuallyFetchResults() }}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: 15, height: 15 }}>
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
          </svg>
          Refresh Results
        </button>
      </motion.div>

      {/* Quick Access */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ marginBottom: 40 }}>
        <p className="section-title">Quick Access</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
          {quickLinks.map((link, i) => (
            <motion.div key={i} whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
              <Link
                to={link.path}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  background: link.color, border: `1px solid ${link.border}`,
                  borderRadius: 12, padding: '16px 18px', textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ fontSize: 28, lineHeight: 1 }}>{link.icon}</div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 2 }}>{link.title}</p>
                  <p style={{ fontSize: 12, color: '#94a3b8' }}>{link.desc}</p>
                </div>
                <div style={{ marginLeft: 'auto', color: '#64748b', fontSize: 16 }}>→</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="card-glass"
        style={{ marginBottom: 32, border: '1px solid rgba(0,212,255,0.15)' }}
      >
        <p className="section-title" style={{ marginBottom: 16 }}>Latest Prediction Summary</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 12 }}>
          {[
            { label: 'Prediction Horizon', value: '5 Days' },
            { label: 'Total Predictions', value: metrics.total_predictions || 0 },
            { label: 'Last Updated', value: metrics.timestamp?.split('T')[0] || '—' },
          ].map((s, i) => (
            <div key={i} className="surface-2" style={{ padding: '12px 16px' }}>
              <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{s.label}</p>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#e2e8f0', fontFamily: 'JetBrains Mono,monospace' }}>{s.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Info cards */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}
      >
        <div className="card-glass" style={{ border: '1px solid rgba(167,139,250,0.15)' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#a78bfa', marginBottom: 10 }}>📚 About This System</p>
          <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.75 }}>
            This dashboard visualizes a CNN model trained on stock market data. Price data is converted to frequency-domain spectrograms using STFT, then the model predicts normalized prices 5 days ahead.
          </p>
        </div>
        <div className="card-glass" style={{ border: '1px solid rgba(244,114,182,0.15)' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#f472b6', marginBottom: 10 }}>🚀 Getting Started</p>
          <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.75 }}>
            Configure training parameters on the Config page, then track progress via the Training page. Explore spectrograms, compare model runs, and review prediction accuracy in detail.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Dashboard
