import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'

/* ── Custom Number Stepper ───────────────────────────────────── */
const NumberStepper = ({ label, name, value, onChange, step = 1, min, disabled }) => {
  const dec = () => {
    if (disabled) return
    const next = Number(value) - step
    if (min !== undefined && next < min) return
    onChange({ target: { name, value: String(next) } })
  }
  const inc = () => {
    if (disabled) return
    onChange({ target: { name, value: String(Number(value) + step) } })
  }
  const handleInput = (e) => {
    if (disabled) return
    onChange({ target: { name, value: e.target.value } })
  }

  const btnBase = {
    width: 16, height: 14, border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    background: 'rgba(0,212,255,0.12)', color: disabled ? '#334155' : '#00d4ff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 10, fontWeight: 700, lineHeight: 1, flexShrink: 0, padding: 0,
    transition: 'all 0.15s ease', borderRadius: 3,
    opacity: disabled ? 0.4 : 0.8,
    userSelect: 'none',
  }

  return (
    <div>
      <label className="form-label">{label}</label>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 0, position: 'relative',
        background: 'rgba(8,13,26,0.6)',
        border: '1px solid rgba(99,179,237,0.15)',
        borderRadius: 10, padding: '8px 12px',
        transition: 'border-color 0.2s',
      }}
        onFocus={e => e.currentTarget.style.borderColor = 'rgba(0,212,255,0.5)'}
        onBlur={e => e.currentTarget.style.borderColor = 'rgba(99,179,237,0.15)'}
      >
        <input
          type="number"
          name={name}
          value={value}
          onChange={handleInput}
          disabled={disabled}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: '#e2e8f0', fontFamily: "'JetBrains Mono',monospace",
            fontSize: 14, fontWeight: 600, paddingRight: 28,
            /* hide native spinners */
            MozAppearance: 'textfield',
            WebkitAppearance: 'none',
          }}
        />
        <div style={{ 
          position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: 1 
        }}>
          <button
            type="button"
            onClick={inc}
            style={{ ...btnBase, borderRadius: '3px 3px 2px 2px' }}
            onMouseEnter={e => !disabled && (e.currentTarget.style.background = 'rgba(0,212,255,0.25)')}
            onMouseLeave={e => !disabled && (e.currentTarget.style.background = 'rgba(0,212,255,0.12)')}
            title="Increase"
          >▲</button>
          <button
            type="button"
            onClick={dec}
            style={{ ...btnBase, borderRadius: '2px 2px 3px 3px' }}
            onMouseEnter={e => !disabled && (e.currentTarget.style.background = 'rgba(0,212,255,0.25)')}
            onMouseLeave={e => !disabled && (e.currentTarget.style.background = 'rgba(0,212,255,0.12)')}
            title="Decrease"
          >▼</button>
        </div>
      </div>
    </div>
  )
}

/* ── Main Component ──────────────────────────────────────────── */
const ConfigPanel = () => {
  const { trainConfig, setTrainConfig, triggerTraining, isTraining, trainingProgress, setCurrentPage } = useStore()
  const [formData, setFormData] = useState(trainConfig)

  useEffect(() => setCurrentPage('config'), [setCurrentPage])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: isNaN(value) ? value
        : (name === 'tickers' ? value.split(',').map(t => t.trim()) : Number(value)),
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTrainConfig(formData)
    await triggerTraining(formData)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      <div className="page-header">
        <h1 className="page-title">Configuration Panel</h1>
        <p className="page-subtitle">Set hyperparameters and launch the training pipeline</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.14)' }}>
          {/* Form header */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28,
            paddingBottom: 20, borderBottom: '1px solid rgba(99,179,237,0.08)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: 'linear-gradient(135deg,#00d4ff,#818cf8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
            }}>⚙️</div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>Training Parameters</p>
              <p style={{ fontSize: 12, color: '#94a3b8' }}>Configure data source and model training settings</p>
            </div>
          </div>

          {/* Stock tickers + dates */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20, marginBottom: 20 }}>
            <div>
              <label className="form-label">Stock Tickers</label>
              <textarea
                name="tickers"
                value={formData.tickers.join(', ')}
                onChange={handleChange}
                placeholder="e.g. RELIANCE.NS, TCS.NS, INFY.NS"
                className="input-glass"
                style={{ height: 80, resize: 'vertical', fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}
                disabled={isTraining}
              />
              <p style={{ fontSize: 11, color: '#8b9cb8', marginTop: 5 }}>Comma-separated Yahoo Finance symbols</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="form-label">Start Date</label>
                <input
                  type="date" name="start_date" value={formData.start_date}
                  onChange={handleChange} className="input-glass" disabled={isTraining}
                />
              </div>
              <div>
                <label className="form-label">End Date</label>
                <input
                  type="date" name="end_date" value={formData.end_date}
                  onChange={handleChange} className="input-glass" disabled={isTraining}
                />
              </div>
            </div>
          </div>

          {/* Custom number steppers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 28 }}>
            <NumberStepper
              label="Batch Size"      name="batch_size"
              value={formData.batch_size}   step={4}   min={1}
              onChange={handleChange}        disabled={isTraining}
            />
            <NumberStepper
              label="Epochs"          name="num_epochs"
              value={formData.num_epochs}   step={5}   min={1}
              onChange={handleChange}        disabled={isTraining}
            />
            <NumberStepper
              label="Learning Rate"   name="learning_rate"
              value={formData.learning_rate} step={0.0001} min={0.00001}
              onChange={handleChange}        disabled={isTraining}
            />
          </div>

          {/* Training progress */}
          {isTraining && trainingProgress > 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{
                background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.2)',
                borderRadius: 10, padding: '16px 18px', marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span className="status-dot warning" />
                <span style={{ fontWeight: 700, color: '#fbbf24', fontSize: 14 }}>Training in Progress</span>
                <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#fbbf24', fontWeight: 700 }}>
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

          {/* Submit */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" disabled={isTraining} className="btn-primary"
              style={{ padding: '10px 28px', fontSize: 14 }}
            >
              {isTraining ? (
                <><span className="spinner-sm" />Training…</>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: 15, height: 15 }}>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Start Training
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Info panels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
        <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.1)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#00d4ff', marginBottom: 14 }}>📝 Training Notes</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Training may take several minutes depending on data size',
              'Results are displayed automatically upon completion',
              'Historical data is fetched from Yahoo Finance',
              'Prices are normalized to 0–1 range during training',
            ].map((note, i) => (
              <li key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: '#94a3b8' }}>
                <span style={{ color: '#00d4ff', flexShrink: 0 }}>▸</span>{note}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-glass" style={{ border: '1px solid rgba(167,139,250,0.1)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#a78bfa', marginBottom: 14 }}>⚙️ Default Parameters</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Batch Size', '16'],
              ['Max Epochs', '50'],
              ['Learning Rate', '0.001'],
              ['Prediction Horizon', '5 days'],
              ['Early Stopping', '5 epochs patience'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: '#94a3b8' }}>{k}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', fontFamily: "'JetBrains Mono',monospace" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ConfigPanel
