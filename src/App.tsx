import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Home from './pages/Home'
import Game from './pages/Game'
import Profile from './pages/Profile'
import PWAInstallPrompt from './components/PWAInstallPrompt'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:category" element={<Game />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </motion.main>
        <PWAInstallPrompt />
      </div>
    </Router>
  )
}

export default App
