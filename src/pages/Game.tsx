import React from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Play, Clock, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'

const Game: React.FC = () => {
  const { category } = useParams<{ category: string }>()

  const categoryNames: Record<string, string> = {
    equipment: 'Equipment Identification',
    form: 'Form Check',
    nutrition: 'Nutrition Myths vs Facts',
    injury: 'Injury Prevention'
  }

  const categoryName = categoryNames[category || ''] || 'Unknown Category'

  return (
    <div className="game-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-900">{categoryName}</h1>
            <p className="text-gray-600">Test your fitness knowledge</p>
          </div>
        </div>

        {/* Game Info Card */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Game Mode</h3>
              <p className="text-gray-600">Quiz Challenge</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fitness-energy/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-fitness-energy" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Time Limit</h3>
              <p className="text-gray-600">10 Questions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-fitness-strength/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-fitness-strength" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Difficulty</h3>
              <p className="text-gray-600">Beginner</p>
            </div>
          </div>
        </div>

        {/* Coming Soon Message */}
        <div className="card text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Play className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Game Coming Soon!
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            We're working hard to bring you an amazing fitness quiz experience. 
            The game engine and question system are currently under development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              <Play className="w-4 h-4 mr-2" />
              Start Demo Game
            </button>
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
            <span>Task 1: Project Foundation ✓</span>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <span>Task 2: Data Models</span>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <span>Task 3: Authentication</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Game
