import React from 'react'
import { motion } from 'framer-motion'
import { User, Trophy, Target, Settings, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

const Profile: React.FC = () => {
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
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        </div>

        {/* Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="card text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Guest User</h2>
              <p className="text-gray-600 mb-4">Fitness Enthusiast</p>
              <div className="flex justify-center space-x-4">
                <button className="btn-primary text-sm">
                  Sign Up
                </button>
                <button className="btn-secondary text-sm">
                  Login
                </button>
              </div>
            </div>
          </div>

          {/* Stats and Progress */}
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-fitness-strength" />
                Game Statistics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">0</div>
                  <div className="text-sm text-gray-600">Games Played</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-fitness-health">0%</div>
                  <div className="text-sm text-gray-600">Win Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-fitness-energy">0</div>
                  <div className="text-sm text-gray-600">Current Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-fitness-progress">0</div>
                  <div className="text-sm text-gray-600">Total Score</div>
                </div>
              </div>
            </div>

            <div className="card mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-fitness-progress" />
                Category Progress
              </h3>
              <div className="space-y-4">
                {['Equipment', 'Form Check', 'Nutrition', 'Injury Prevention'].map((category) => (
                  <div key={category} className="flex items-center justify-between">
                    <span className="text-gray-700">{category}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-gray-300 h-2 rounded-full" style={{ width: '0%' }}></div>
                      </div>
                      <span className="text-sm text-gray-500 w-8 text-right">0%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-gray-600" />
                Account Settings
              </h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Notification Preferences</div>
                  <div className="text-sm text-gray-600">Manage your notification settings</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Privacy Settings</div>
                  <div className="text-sm text-gray-600">Control your data and privacy</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Premium Subscription</div>
                  <div className="text-sm text-gray-600">Upgrade to premium features</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Notice */}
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

export default Profile
