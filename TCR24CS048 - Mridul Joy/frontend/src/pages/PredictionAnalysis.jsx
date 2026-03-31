import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'

const EmptyState = ({ icon, message, hint }) => (
  <div style={{ padding: '64px 32px', textAlign: 'center', color: '#8b9cb8' }}>
    <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
    <p style={{ fontSize: 15, fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>{message}</p>
    <p style={{ fontSize: 13, color: '#8b9cb8' }}>{hint}</p>
  </div>
)

const PredictionAnalysis = () => {
  const {
    setCurrentPage, fetchEvaluation,
    predictions, actualValues, errors, predictionDates, predictionTickers,
    isLoading, error,
  } = useStore()

  useEffect(() => { setCurrentPage('predictions'); fetchEvaluation() }, [setCurrentPage, fetchEvaluation])

  if (isLoading) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header"><h1 className="page-title">Prediction Analysis</h1></div>
      <div className="card-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 48 }}>
        <div className="spinner" />
        <span style={{ color: '#94a3b8' }}>Loading predictions…</span>
      </div>
    </motion.div>
  )

  if (error) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header"><h1 className="page-title">Prediction Analysis</h1></div>
      <div className="card-glass" style={{ border: '1px solid rgba(251,113,133,0.25)', textAlign: 'center', padding: 48 }}>
        <p style={{ color: '#fb7185', fontWeight: 600, marginBottom: 8 }}>Failed to load predictions</p>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>{error}</p>
      </div>
    </motion.div>
  )

  if (!predictions || predictions.length === 0) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header">
        <h1 className="page-title">Prediction Analysis</h1>
        <p className="page-subtitle">Compare predicted vs actual stock prices</p>
      </div>
      <div className="card-glass">
        <EmptyState icon="🎯" message="No predictions available yet" hint="Navigate to the Config page to start training." />
      </div>
    </motion.div>
  )

  const summaryStats = [
    { label: 'Total Predictions', value: predictions.length },
    { label: 'Unique Dates',      value: new Set(predictionDates).size },
    { label: 'Unique Tickers',    value: new Set(predictionTickers).size },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Prediction Analysis</h1>
          <p className="page-subtitle">Comparing {predictions.length} predictions with actual values</p>
        </div>
      </div>

      {/* Summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 12 }}>
        {summaryStats.map((s, i) => (
          <div key={i} className="card-metric" style={{ padding: '16px 18px' }}>
            <p className="metric-label">{s.label}</p>
            <p style={{ fontSize: 28, fontWeight: 700, color: '#e2e8f0', fontFamily: 'JetBrains Mono,monospace', marginTop: 6 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.12)', padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 480 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Ticker</th>
                <th style={{ textAlign: 'right' }}>Predicted (₹)</th>
                <th style={{ textAlign: 'right' }}>Actual (₹)</th>
                <th style={{ textAlign: 'right' }}>Error</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((pred, idx) => {
                const e = errors?.[idx]
                const validErr = typeof e === 'number' && isFinite(e)
                const small = validErr && Math.abs(e) < 50
                return (
                  <tr key={idx}>
                    <td style={{ color: '#94a3b8', fontFamily: 'JetBrains Mono,monospace', fontSize: 12 }}>
                      {predictionDates[idx] || '—'}
                    </td>
                    <td>
                      <span className="badge badge-cyan" style={{ fontSize: 10 }}>
                        {predictionTickers[idx] || '—'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', color: '#00d4ff', fontFamily: 'JetBrains Mono,monospace' }}>
                      {typeof pred === 'number' ? pred.toFixed(2) : '—'}
                    </td>
                    <td style={{ textAlign: 'right', color: '#34d399', fontFamily: 'JetBrains Mono,monospace' }}>
                      {actualValues[idx] !== undefined ? actualValues[idx].toFixed(2) : '—'}
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'JetBrains Mono,monospace', color: validErr ? (small ? '#fbbf24' : '#fb7185') : '#334155' }}>
                      {validErr ? e.toFixed(2) : '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Educational Section */}
      <div className="card-glass" style={{ border: '2px solid rgba(0,212,255,0.2)', padding: '24px', background: 'rgba(0,212,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>📚</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#00d4ff' }}>Using Predictions in Trading</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reading Error Colors</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li><span style={{ color: '#fbbf24' }}>🟡 Amber (small errors)</span> = Good prediction</li>
              <li><span style={{ color: '#fb7185' }}>🔴 Red (large errors)</span> = Lower confidence</li>
              <li><span style={{ color: '#94a3b8' }}>⚪ Gray (no error)</span> = No prediction</li>
            </ul>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Trading Strategy</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Use predictions when error is low (amber zone). Red error predictions need more caution. Check multiple predictions for the same ticker – consistency increases confidence.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Action Items</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li>✓ Filter by small errors first</li>
              <li>✓ Compare with actual prices</li>
              <li>✓ Build confidence over time</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default PredictionAnalysis
