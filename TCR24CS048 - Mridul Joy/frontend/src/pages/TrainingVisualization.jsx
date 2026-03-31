import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import useStore from '../store'

const StatCard = ({ label, value }) => (
  <div className="surface-2" style={{ padding: '14px 18px' }}>
    <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{label}</p>
    <p style={{ fontSize: 22, fontWeight: 700, color: '#00d4ff', fontFamily: 'JetBrains Mono,monospace' }}>{value}</p>
  </div>
)

const TrainingVisualization = () => {
  const { trainingHistory, fetchTrainingHistory, setCurrentPage } = useStore()

  useEffect(() => {
    setCurrentPage('training')
    fetchTrainingHistory()
  }, [setCurrentPage, fetchTrainingHistory])

  const chartData = (trainingHistory.epochs || []).map((epoch, idx) => ({
    epoch,
    train_loss: trainingHistory.train_loss?.[idx] || 0,
    val_loss:   trainingHistory.val_loss?.[idx] || 0,
  }))

  const tooltipStyle = {
    contentStyle: {
      background: 'rgba(8,13,26,0.95)',
      border: '1px solid rgba(0,212,255,0.25)',
      borderRadius: 10, fontSize: 12,
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    },
    labelStyle: { color: '#94a3b8', fontWeight: 600 },
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Training Visualization</h1>
        <p className="page-subtitle">Monitor model convergence and validation performance</p>
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12 }}>
        <StatCard label="Best Epoch"     value={trainingHistory.best_epoch || '—'} />
        <StatCard label="Best Val Loss"  value={(trainingHistory.best_val_loss || 0).toFixed(5)} />
        <StatCard label="Total Epochs"   value={trainingHistory.total_epochs_trained || 0} />
        <StatCard label="Early Stop"     value="5 epochs" />
      </div>

      {/* Loss chart */}
      <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.14)', padding: '28px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>Loss Curves</p>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>Training vs validation loss over epochs</p>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {[{ color: '#3b82f6', label: 'Train' }, { color: '#f472b6', label: 'Val' }].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 3, background: l.color, borderRadius: 2 }} />
                <span style={{ fontSize: 12, color: '#94a3b8' }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={380}>
            <LineChart data={chartData} margin={{ top: 8, right: 24, left: -8, bottom: 8 }}>
              <defs>
                <linearGradient id="trainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f472b6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f472b6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 4" stroke="rgba(99,179,237,0.07)" />
              <XAxis dataKey="epoch" stroke="#475569" tick={{ fill: '#8b9cb8', fontSize: 11 }} tickLine={false} />
              <YAxis stroke="#475569" tick={{ fill: '#8b9cb8', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#64748b', paddingTop: 16 }} />
              <Line type="monotone" dataKey="train_loss" stroke="#3b82f6" strokeWidth={2.5}
                dot={false} name="Training Loss" isAnimationActive activeDot={{ r: 4, strokeWidth: 0 }} />
              <Line type="monotone" dataKey="val_loss" stroke="#f472b6" strokeWidth={2.5}
                dot={false} name="Validation Loss" isAnimationActive activeDot={{ r: 4, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#8b9cb8' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: 40, height: 40, opacity: 0.5 }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p style={{ fontSize: 14 }}>No training data available yet</p>
            <p style={{ fontSize: 12 }}>Start training from the Config page</p>
          </div>
        )}
      </div>

      {/* Key info */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
        {[
          { title: 'Training Summary', items: [
            ['Total Epochs Trained', trainingHistory.total_epochs_trained || 0],
            ['Best Validation Loss', (trainingHistory.best_val_loss || 0).toFixed(6)],
            ['Best Epoch', trainingHistory.best_epoch || '—'],
          ]},
          { title: 'Model Configuration', items: [
            ['Early Stopping', '5 epochs patience'],
            ['Architecture', 'CNN + Spectrogram'],
            ['Input Shape', '5 × 128 × 18'],
          ]},
        ].map((section, si) => (
          <div key={si} className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.1)' }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#00d4ff', marginBottom: 16 }}>{section.title}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {section.items.map(([label, val], ii) => (
                <div key={ii} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: '#94a3b8' }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', fontFamily: 'JetBrains Mono,monospace' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Educational Section */}
      <div className="card-glass" style={{ border: '2px solid rgba(0,212,255,0.2)', padding: '24px', background: 'rgba(0,212,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>📚</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#00d4ff' }}>Understanding Training Curves</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Why This Matters</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Training curves show how well your model is learning. When both blue (training) and pink (validation) curves decrease together, your model is improving. If they diverge, the model may be overfitting.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>For Stock Trading</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>A well-trained model makes consistent predictions. Look for smooth curves that stabilize – this means your model learned real patterns in stock prices, not noise. Early stopping prevents overtraining.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>What to Look For</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li>✓ Both curves trending downward = learning</li>
              <li>✓ Curves converging = good fit</li>
              <li>⚠ Validation curve rising = possible overfitting</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default TrainingVisualization
