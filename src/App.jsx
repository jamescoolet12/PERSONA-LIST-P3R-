import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import menuVideo from './assets/Mainn.mp4'
import main1 from './assets/main1.mp4'
import main2 from './assets/main2.mp4'
import main3 from './assets/main3.mp4'
import P3Menu from './P3Menu'
import VideoPage from './VideoPage'
import ResumePage from './ResumePage'
import PageTransition from './PageTransition'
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

export default function App() {
  return <AnimatedRoutes />
}