import { useState, useEffect } from 'react'
import Landing from './components/Landing'
import Dashboard from './components/Dashboard'
import Confetti from './components/Confetti'

export default function App() {
  const [screen, setScreen] = useState('landing') // 'landing' | 'dashboard'
  const [showConfetti, setShowConfetti] = useState(false)

  function handleLaunch() {
    setScreen('dashboard')
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  useEffect(() => {
    if (screen === 'dashboard') {
      window.scrollTo({ top: 0 })
    }
  }, [screen])

  return (
    <>
      {showConfetti && <Confetti />}
      {screen === 'landing' && <Landing onLaunch={handleLaunch} />}
      {screen === 'dashboard' && <Dashboard />}
    </>
  )
}
