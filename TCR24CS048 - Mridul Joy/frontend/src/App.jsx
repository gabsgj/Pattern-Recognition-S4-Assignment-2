import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import useStore from './store'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import TrainingVisualization from './pages/TrainingVisualization'
import PredictionAnalysis from './pages/PredictionAnalysis'
import SpectrogramViewer from './pages/SpectrogramViewer'
import MetricsDashboard from './pages/MetricsDashboard'
import ErrorAnalysis from './pages/ErrorAnalysis'
import ConfigPanel from './pages/ConfigPanel'

function App() {
  const { isTraining, checkPipelineStatus } = useStore()

  // Poll pipeline status every 2 seconds when training
  useEffect(() => {
    if (isTraining) {
      const interval = setInterval(() => {
        checkPipelineStatus()
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isTraining, checkPipelineStatus])

  return (
    <Router>
      <div className="min-h-screen bg-gradient-premium flex flex-col">
        <Navigation />
        
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/training" element={<TrainingVisualization />} />
            <Route path="/predictions" element={<PredictionAnalysis />} />
            <Route path="/spectrograms" element={<SpectrogramViewer />} />
            <Route path="/metrics" element={<MetricsDashboard />} />
            <Route path="/errors" element={<ErrorAnalysis />} />
            <Route path="/config" element={<ConfigPanel />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
