import React, { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine
} from 'recharts'
import useStore from '../store'

/* ── Recharts tooltip style ───────────────────────────────────── */
const tooltipStyle = {
  contentStyle: {
    background: 'rgba(8,13,26,0.97)', border: '1px solid rgba(0,212,255,0.2)',
    borderRadius: 10, fontSize: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
  },
  labelStyle: { color: '#94a3b8' },
}

/* ── Beautiful custom histogram rendered in pure SVG ─────────── */
const GlowHistogram = ({ data, height = 300 }) => {
  if (!data || data.length === 0) return null

  const padding = { top: 24, right: 20, bottom: 48, left: 44 }
  const maxCount = Math.max(...data.map(d => d.count))
  const barGap = 6
  const totalBars = data.length

  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      <svg width="100%" height={height} style={{ overflow: 'visible' }}>
        <defs>
          {/* Per-bar gradient definitions */}
          {data.map((_, i) => {
            // Color shifts from violet (left/negative) through cyan (center) to rose (right/positive)
            const t = i / Math.max(totalBars - 1, 1)
            const color = interpolateColor(t)
            return (
              <linearGradient key={i} id={`barGrad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor={color} stopOpacity={0.95} />
                <stop offset="85%"  stopColor={color} stopOpacity={0.4}  />
                <stop offset="100%" stopColor={color} stopOpacity={0.05} />
              </linearGradient>
            )
          })}
          {/* Glow filter */}
          <filter id="barGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Strong glow for tallest bar */}
          <filter id="barGlowStrong" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* We use a foreignObject-based responsive layout trick via viewBox */}
        <ResponsiveSVGBars
          data={data}
          maxCount={maxCount}
          padding={padding}
          height={height}
          barGap={barGap}
        />
      </svg>
    </div>
  )
}

/* Color interpolation: violet → cyan → rose based on position */
function interpolateColor(t) {
  // 0 → violet (#818cf8), 0.5 → cyan (#00d4ff), 1 → rose (#fb7185)
  if (t < 0.5) {
    const s = t * 2
    return lerpColor('#818cf8', '#00d4ff', s)
  } else {
    const s = (t - 0.5) * 2
    return lerpColor('#00d4ff', '#fb7185', s)
  }
}
function lerpColor(a, b, t) {
  const ah = parseInt(a.slice(1), 16), bh = parseInt(b.slice(1), 16)
  const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff
  const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff
  const rr = Math.round(ar + (br - ar) * t)
  const rg = Math.round(ag + (bg - ag) * t)
  const rb = Math.round(ab + (bb - ab) * t)
  return `rgb(${rr},${rg},${rb})`
}

/* Inner SVG bar renderer using inline sized approach */
const ResponsiveSVGBars = ({ data, maxCount, padding, height, barGap }) => {
  // We use a simple percentage-based width trick
  const W = 760 // internal viewBox width
  const chartW = W - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom
  const barW = (chartW - barGap * (data.length - 1)) / data.length

  const getBarHeight = (count) => (count / maxCount) * chartH
  const getBarX = (i) => padding.left + i * (barW + barGap)
  const getBarY = (count) => padding.top + chartH - getBarHeight(count)

  // Y axis ticks
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(r => ({
    value: Math.round(r * maxCount),
    y: padding.top + chartH * (1 - r),
  }))

  return (
    <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height: '100%' }}>
      <defs>
        {data.map((_, i) => {
          const t = i / Math.max(data.length - 1, 1)
          const color = interpolateColor(t)
          return (
            <linearGradient key={i} id={`sg-barGrad-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={color} stopOpacity={0.95} />
              <stop offset="75%"  stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          )
        })}
        <filter id="sg-glow">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="sg-glowStrong">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <line key={i}
          x1={padding.left} x2={W - padding.right}
          y1={tick.y} y2={tick.y}
          stroke="rgba(99,179,237,0.08)" strokeWidth={1} strokeDasharray="4 4"
        />
      ))}

      {/* Y axis labels */}
      {yTicks.map((tick, i) => (
        <text key={i} x={padding.left - 8} y={tick.y + 4}
          textAnchor="end" fill="#8b9cb8" fontSize={10} fontFamily="JetBrains Mono,monospace"
        >{tick.value}</text>
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        const bx = getBarX(i)
        const bh = getBarHeight(d.count)
        const by = getBarY(d.count)
        const isMax = d.count === maxCount
        const t = i / Math.max(data.length - 1, 1)
        const color = interpolateColor(t)

        return (
          <g key={i}>
            {/* Glow shadow bar (blurred copy behind) */}
            <rect
              x={bx + 2} y={by + 4} width={barW - 4} height={bh}
              rx={5} ry={5}
              fill={color} opacity={0.25}
              filter={`url(#${isMax ? 'sg-glowStrong' : 'sg-glow'})`}
            />

            {/* Main bar */}
            <motion.rect
              x={bx + 2} y={by} width={barW - 4} height={bh}
              rx={6} ry={6}
              fill={`url(#sg-barGrad-${i})`}
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: `${bx + barW / 2}px ${padding.top + chartH}px` }}
            />

            {/* Top accent line */}
            <rect x={bx + 4} y={by} width={barW - 8} height={2} rx={1}
              fill={color} opacity={0.9}
            />

            {/* Count label above bar */}
            <text
              x={bx + barW / 2} y={by - 6}
              textAnchor="middle" fill={color}
              fontSize={10} fontFamily="JetBrains Mono,monospace" fontWeight={700}
              opacity={d.count > 0 ? 0.85 : 0}
            >{d.count}</text>

            {/* X axis label */}
            <text
              x={bx + barW / 2} y={padding.top + chartH + 18}
              textAnchor="middle" fill="#8b9cb8"
              fontSize={10} fontFamily="JetBrains Mono,monospace"
            >{d.range}</text>
          </g>
        )
      })}

      {/* Axes */}
      <line x1={padding.left} x2={padding.left} y1={padding.top} y2={padding.top + chartH}
        stroke="rgba(99,179,237,0.12)" strokeWidth={1} />
      <line x1={padding.left} x2={W - padding.right} y1={padding.top + chartH} y2={padding.top + chartH}
        stroke="rgba(99,179,237,0.12)" strokeWidth={1} />
    </svg>
  )
}

/* ── Main ErrorAnalysis Component ────────────────────────────── */
const ErrorAnalysis = () => {
  const { setCurrentPage, fetchEvaluation, errors, predictions, isLoading, error } = useStore()

  useEffect(() => { setCurrentPage('errors'); fetchEvaluation() }, [setCurrentPage, fetchEvaluation])

  const errorStats = useMemo(() => {
    if (!errors || errors.length === 0) return null
    const valid = errors.filter(e => typeof e === 'number' && isFinite(e))
    if (!valid.length) return null
    const mean = valid.reduce((a, b) => a + b, 0) / valid.length
    const variance = valid.reduce((a, b) => a + (b - mean) ** 2, 0) / valid.length
    return {
      mean, std: Math.sqrt(variance),
      min: Math.min(...valid), max: Math.max(...valid),
      mae: valid.reduce((a, b) => a + Math.abs(b), 0) / valid.length,
      rmse: Math.sqrt(valid.reduce((a, b) => a + b * b, 0) / valid.length),
      count: valid.length,
    }
  }, [errors])

  const histogramData = useMemo(() => {
    if (!errors || errors.length < 10) return []
    const valid = errors.filter(e => typeof e === 'number' && isFinite(e))
    if (!valid.length) return []
    const mn = Math.min(...valid), mx = Math.max(...valid)
    const bucketSize = (mx - mn || 1) / 10
    const hist = Array.from({ length: 10 }, (_, i) => ({
      range: `${(mn + i * bucketSize).toFixed(0)}`, count: 0,
    }))
    valid.forEach(e => { const idx = Math.min(Math.floor((e - mn) / bucketSize), 9); hist[idx].count++ })
    return hist.filter(h => h.count > 0)
  }, [errors])

  const residualsData = useMemo(() => {
    if (!predictions || !errors || !predictions.length) return []
    return predictions
      .map((pred, idx) => ({ prediction: pred, error: errors[idx], idx }))
      .filter(d => typeof d.error === 'number' && isFinite(d.error))
      .slice(0, 100)
  }, [predictions, errors])

  if (isLoading) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header"><h1 className="page-title">Error Analysis</h1></div>
      <div className="card-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 56 }}>
        <div className="spinner" /><span style={{ color: '#94a3b8' }}>Loading error data…</span>
      </div>
    </motion.div>
  )

  if (!errors || errors.length === 0) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter">
      <div className="page-header">
        <h1 className="page-title">Error Analysis</h1>
        <p className="page-subtitle">Prediction error distribution and residual analysis</p>
      </div>
      <div className="card-glass" style={{ textAlign: 'center', padding: 64 }}>
        <p style={{ fontSize: 36, marginBottom: 12 }}>🔍</p>
        <p style={{ color: '#94a3b8', fontWeight: 600, marginBottom: 6 }}>No error data available yet</p>
        <p style={{ color: '#8b9cb8', fontSize: 13 }}>Start training from the Config page</p>
      </div>
    </motion.div>
  )

  const statItems = [
    { label: 'Mean Error', value: errorStats?.mean  ?? 0, color: '#00d4ff' },
    { label: 'Std Dev',    value: errorStats?.std   ?? 0, color: '#818cf8' },
    { label: 'MAE',        value: errorStats?.mae   ?? 0, color: '#34d399' },
    { label: 'RMSE',       value: errorStats?.rmse  ?? 0, color: '#f472b6' },
    { label: 'Min',        value: errorStats?.min   ?? 0, color: '#64748b' },
    { label: 'Max',        value: errorStats?.max   ?? 0, color: '#64748b' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-pageEnter space-y-6">
      <div className="page-header">
        <h1 className="page-title">Error Analysis</h1>
        <p className="page-subtitle">Prediction error distribution and residual analysis</p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 12 }}>
        {statItems.map(s => (
          <div key={s.label} className="card-metric" style={{ padding: '16px 18px', border: `1px solid ${s.color}22` }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: s.color, borderRadius: '12px 12px 0 0', opacity: 0.6 }} />
            <p className="metric-label">{s.label}</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: "'JetBrains Mono',monospace", marginTop: 8 }}>
              {s.value.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* ── Stunning SVG Histogram ── */}
      {histogramData.length > 0 && (
        <div className="card-glass" style={{
          border: '1px solid rgba(0,212,255,0.12)',
          padding: '28px 24px 12px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Background radial glow */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(0,212,255,0.04) 0%, transparent 70%)',
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, position: 'relative' }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0' }}>Error Distribution</p>
              <p style={{ fontSize: 12, color: '#8b9cb8', marginTop: 3 }}>
                Frequency histogram of {errorStats?.count ?? 0} prediction errors
              </p>
            </div>
            {/* Color legend */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 64, height: 6, borderRadius: 3, background: 'linear-gradient(90deg, #818cf8, #00d4ff, #fb7185)' }} />
              <span style={{ fontSize: 10, color: '#8b9cb8', marginLeft: 4 }}>–  Negative → Zero → Positive  +</span>
            </div>
          </div>

          <GlowHistogram data={histogramData} height={300} />
        </div>
      )}

      {/* Scatter residuals */}
      {residualsData.length > 0 && (
        <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.12)', padding: '24px 24px 16px' }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 4 }}>Residuals vs Predictions</p>
          <p style={{ fontSize: 12, color: '#8b9cb8', marginBottom: 20 }}>
            Points should scatter randomly around y=0 — patterns indicate systematic bias
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <ScatterChart margin={{ top: 16, right: 16, bottom: 16, left: -8 }}>
              <defs>
                <radialGradient id="dotGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#00d4ff" stopOpacity={1}   />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity={0.6} />
                </radialGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 4" stroke="rgba(99,179,237,0.07)" />
              <XAxis dataKey="prediction" name="Prediction" stroke="#475569"
                tick={{ fill: '#8b9cb8', fontSize: 10 }} tickLine={false} type="number" />
              <YAxis dataKey="error" name="Error" stroke="#475569"
                tick={{ fill: '#8b9cb8', fontSize: 10 }} tickLine={false} axisLine={false} type="number" />
              <Tooltip {...tooltipStyle} />
              {/* Zero reference line with glow tint */}
              <ReferenceLine y={0} stroke="#fb7185" strokeWidth={1.5} strokeDasharray="5 3"
                label={{ value: 'zero', fill: '#fb718560', fontSize: 10, position: 'right' }} />
              <Scatter data={residualsData} fill="url(#dotGrad)" name="Residuals" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Interpretation */}
      <div className="card-glass" style={{ border: '1px solid rgba(0,212,255,0.08)', padding: '20px 24px' }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: '#00d4ff', marginBottom: 14 }}>Interpretation Guide</p>
        <ul style={{
          listStyle: 'none', padding: 0, margin: 0,
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10,
        }}>
          {[
            ['MAE',           'Average absolute error — lower is better'],
            ['RMSE',          'Penalizes large errors more — lower is better'],
            ['Mean Error',    'Should be near zero (no systematic bias)'],
            ['Distribution',  'Should be centered around 0'],
            ['Residuals',     'Should scatter randomly around y=0'],
            ['Patterns',      'Systematic patterns indicate model bias'],
          ].map(([term, desc]) => (
            <li key={term} style={{ display: 'flex', gap: 8, fontSize: 12, color: '#94a3b8' }}>
              <span style={{ color: '#00d4ff', fontWeight: 700, flexShrink: 0 }}>{term}:</span>
              {desc}
            </li>
          ))}
        </ul>
      </div>

      {/* Educational Section */}
      <div className="card-glass" style={{ border: '2px solid rgba(0,212,255,0.2)', padding: '24px', background: 'rgba(0,212,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>📚</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#00d4ff' }}>Using Errors to Improve Trading</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>What Errors Mean</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Errors show how far predictions miss actual prices. If your model has 5% error consistently, accept that margin in your trades. Larger errors = less confidence in specific predictions.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#34d399', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Distribution Insights</p>
            <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6 }}>Centered histogram = unbiased model (good!). Histogram shifted left/right = predicts systematically high/low. Learn the bias pattern and adjust expectations accordingly.</p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#818cf8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reading Residuals Chart</p>
            <ul style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, paddingLeft: 16 }}>
              <li>✓ Random scatter = healthy model</li>
              <li>⚠ Visible pattern = model weakness</li>
              <li>⚠ Errors increase with price = model struggles with high values</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ErrorAnalysis
