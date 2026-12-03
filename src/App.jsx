import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import menuVideo from './assets/Mainn.mp4'
import main1 from './assets/main1.mp4'
import main2 from './assets/main2.mp4'
import main3 from './assets/main3.mp4'
import TitleScreen from './assets/titlescreen.mp4'
import P3Menu from './P3Menu'
import VideoPage from './VideoPage'
import ResumePage from './ResumePage'
import PageTransition from './PageTransition'
import { startMusic, playSelect } from './sound'
import './App.css'

function MenuScreen() {
  const navigate = useNavigate()
  return (
    <div id="menu-screen">
      <video src={menuVideo} autoPlay loop muted playsInline />
      <P3Menu onNavigate={(page) => navigate(`/${page}`)} />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition><MenuScreen /></PageTransition>
        } />
        <Route path="/magic" element={
          <PageTransition><ResumePage src={main1} variant="magic" /></PageTransition>
        } />
        <Route path="/physical" element={
          <PageTransition><ResumePage src={main2} variant="physical" /></PageTransition>
        } />
        <Route path="/support" element={
          <PageTransition><ResumePage src={main3} variant="support" /></PageTransition>
        } />
        <Route path="/overall" element={
          <PageTransition><ResumePage src={main2} variant="overall" /></PageTransition>
        } />
        <Route path="/info" element={
          <PageTransition><ResumePage src={main1} variant="info" /></PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  )
}

function StartScreen({ onStart }) {
  useEffect(() => {
    const go = () => onStart()
    window.addEventListener('keydown', go)
    return () => window.removeEventListener('keydown', go)
  }, [onStart])

  return (
    <div
      onClick={onStart}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999, background: '#000',
        color: '#fff', display: 'flex', alignItems: 'center',
        justifyContent: 'center', cursor: 'pointer',
        fontFamily: "'Anton', 'Bebas Neue', sans-serif",
        fontSize: 'clamp(24px, 4vw, 48px)', letterSpacing: '0.12em',
      }}
    >
      <video src={TitleScreen} autoPlay loop playsInline />
    </div>
  )
}

export default function App() {
  const [started, setStarted] = useState(false)

  const handleStart = () => {
    if (started) return
    startMusic()
    playSelect()
    setStarted(true)
  }

  return (
    <>
      {!started && <StartScreen onStart={handleStart} />}
      {started && <AnimatedRoutes />}
    </>
  )
}
