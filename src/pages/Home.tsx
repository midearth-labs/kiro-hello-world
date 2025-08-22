import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play, Users, Trophy, TrendingUp } from 'lucide-react'

const Home: React.FC = () => {
  const gameCategories = [
    {
      id: 'equipment',
      name: 'Equipment Identification',
      description: 'Learn to identify and use fitness equipment correctly',
      icon: '🏋️',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'form',
      name: 'Form Check',
      description: 'Master proper exercise form and technique',
      icon: '🧘',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'nutrition',
      name: 'Nutrition Myths vs Facts',
      description: 'Separate fitness fact from fiction',
      icon: '🥗',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'injury',
      name: 'Injury Prevention',
      description: 'Learn how to stay safe and prevent injuries',
      icon: '🩹',
      color: 'from-red-500 to-red-600'
    }
  ]

  return (
    <div className="game-container">
      {/* Hero Section */}
      <motion.section 
        className="text-center py-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-display">
          Master Fitness Through
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-fitness-strength">
            {' '}Smart Gaming
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Join thousands of fitness enthusiasts learning through AI-powered quizzes, 
          competing with friends, and building a healthier future together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/game/equipment" className="btn-primary text-lg px-8 py-3">
            <Play className="w-5 h-5 mr-2 inline" />
            Start Playing
          </Link>
          <button className="btn-secondary text-lg px-8 py-3">
            <Users className="w-5 h-5 mr-2 inline" />
            Join Community
          </button>
        </div>
      </motion.section>

      {/* Game Categories */}
      <motion.section 
        className="py-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 font-display">
          Choose Your Fitness Challenge
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gameCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="card hover:shadow-lg transition-all duration-300 cursor-pointer group"
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link to={`/game/${category.id}`}>
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-center text-sm">
                  {category.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-16 bg-white rounded-2xl shadow-sm border border-gray-200"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 font-display">
            Why Choose Fitness AI Game?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gamified Learning</h3>
              <p className="text-gray-600">Transform fitness education into an engaging game experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fitness-health/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-fitness-health" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Social Competition</h3>
              <p className="text-gray-600">Challenge friends and compete in weekly leagues</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fitness-progress/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-fitness-progress" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Content</h3>
              <p className="text-gray-600">Continuously updated questions and personalized difficulty</p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Home
