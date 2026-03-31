import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'

const MetricsDashboard = () => {
  const { metrics, setCurrentPage, fetchMetrics, fetchEvaluation, isLoading, error } = useStore()
  const [activeTab, setActiveTab] = useState('normalized')

  useEffect(() => {
    setCurrentPage('metrics')
    fetchMetrics()
    fetchEvaluation()
  }, [setCurrentPage, fetchMetrics, fetchEvaluation])

  const displayMetrics = activeTab === 'normalized' ? metrics.normalized_scale : metrics.original_scale_inr
  const hasMetrics = displayMetrics && Object.keys(displayMetrics).length > 0

  const metricColor = (key) => {
    if (key === 'r2')   return { color: '#34d399', label: 'R² Score' }
    if (key === 'mae')  return { color: '#00d4ff', label: 'MAE' }
    if (key === 'rmse') return { color: '#818cf8', label: 'RMSE' }
    if (key === 'mse')  return { color: '#f472b6', label: 'MSE' }
    if (key === 'mape') return { color: '#fbbf24', label: 'MAPE' }
    return { color: '#94a3b8', label: key.replace(/_/g, ' ').toUpperCase() }
  }

  const LoadingView = (
    <div className="card-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 56 }}>
      <div className="spinner" /><span style={{ color: '#94a3b8' }}>Loading metrics…</span>
    </div>
  )

  const ErrorView = (
    <div className="card-glass" style={{ border: '1px solid rgba(251,113,133,0.25)', textAlign: 'center', padding: 48 }}>
      <p style={{ color: '#fb7185', fontWeight: 600, marginBottom: 8 }}>Error loading metrics</p>
      <p style={{ color: '#94a3b8', fontSize: 13 }}>{error}</p>
    </div>
  )

  const EmptyView = (
    <div className="card-glass" style={{ textAlign: 'center', padding: 64 }}>
      <p style={{ fontSize: 36, marginBottom: 12 }}>📊</p>
      <p style={{ color: '#94a3b8', fontWeight: 600, marginBottom: 6 }}>No metrics available yet</p>
      <p style={{ color: '#8b9cb8', fontSize: 13 }}>Start training from the Config page</p>
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      <div className="page-header">
        <h1 className="page-title">Performance Metrics</h1>
        <p className="page-subtitle">Comprehensive model evaluation statistics</p>
      </div>

      {isLoading ? LoadingView : error ? ErrorView : !hasMetrics ? EmptyView : (
        <>
          {/* Tab switcher */}
          <div className="tab-group" style={{ alignSelf: 'flex-start', width: 'fit-content' }}>
            {[
              { id: 'normalized', label: 'Normalized Scale' },
              { id: 'original',   label: 'Original Scale (₹)' },
            ].map(t => (
              <button
                key={t.id}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Metric grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 14 }}>
            {Object.entries(displayMetrics).map(([key, val]) => {
              const { color, label } = metricColor(key)
              return (
                <motion.div
                  key={key}
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="card-metric"
                  style={{ border: `1px solid ${color}22` }}
                >
                  {/* Accent top line */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: color, borderRadius: '12px 12px 0 0', opacity: 0.6 }} />
                  <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#8b9cb8', marginBottom: 10 }}>
                    {label}
                  </p>
                  <p style={{ fontSize: 26, fontWeight: 700, color, fontFamily: 'JetBrains Mono,monospace', lineHeight: 1 }}>
                    {typeof val === 'number' ? val.toFixed(4) : val}
                  </p>
                  <p style={{ fontSize: 11, color: '#8b9cb8', marginTop: 8 }}>
                    {activeTab === 'normalized' ? 'Normalized (0–1)' : 'INR (₹)'}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Summary footer */}
          <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.1)', padding: '20px 24px' }}>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontSize: 11, color: '#8b9cb8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Metrics Computed</p>
                <p style={{ fontSize: 22, fontWeight: 700, color: '#e2e8f0', fontFamily: 'JetBrains Mono,monospace' }}>{Object.keys(displayMetrics).length}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, color: '#8b9cb8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Scale</p>
                <p style={{ fontSize: 22, fontWeight: 700, color: '#e2e8f0' }}>
                  {activeTab === 'normalized' ? 'Normalized 0–1' : 'Original ₹'}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Educational Section */}
      {hasMetrics && (
        <div className="card-glass" style={{ border: '2px solid rgba(0,212,255,0.2)', padding: '24px', background: 'rgba(0,212,255,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span style={{ fontSize: 20 }}>📚</span>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#00d4ff' }}>Understanding Your Metrics</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#34d399', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>R² Score (0 to 1)</p>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>How well predictions fit actual values. Higher is better. Above 0.7 = good model. Below 0.5 = poor predictions for trading.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>MAE – Mean Absolute Error</p>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Average prediction error in rupees. Lower is better. If MAE=₹50, predictions are within ±₹50 on average.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#818cf8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>RMSE – Root Mean Squared Error</p>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Penalizes large errors more. Higher RMSE than MAE = few big mistakes. Good for detecting outliers in predictions.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#fbbf24', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>MAPE – Mean Absolute Percentage Error</p>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Percentage error. For trading: &lt;5% = excellent, 5-10% = good, &gt;10% = use with caution.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#34d399', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Normalized vs Original</p>
              <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Normalized = scaled 0-1 for model training. Original = actual rupee values for real trading decisions.</p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default MetricsDashboard
