import React, { useState } from 'react'
import { Edit, Heart, Clock, Settings } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Tag from './ui/Tag'
import { useApp } from '../context/AppContext'
import { dietaryPreferences, healthGoals } from '../data/mockData'

const UserProfile = () => {
  const { user, setUser, favorites } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(user)

  const handleSave = () => {
    setUser(editData)
    localStorage.setItem('vibebite_user', JSON.stringify(editData))
    setIsEditing(false)
  }

  const togglePreference = (preference) => {
    setEditData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(preference)
        ? prev.dietaryPreferences.filter(p => p !== preference)
        : [...prev.dietaryPreferences, preference]
    }))
  }

  const toggleGoal = (goal) => {
    setEditData(prev => ({
      ...prev,
      healthGoals: prev.healthGoals.includes(goal)
        ? prev.healthGoals.filter(g => g !== goal)
        : [...prev.healthGoals, goal]
    }))
  }

  if (!user) return null

  return (
    <div className="py-6 space-y-6">
      {/* Profile Header */}
      <Card>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{user.name}</h1>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2"
            >
              <Edit size={16} />
              <span>{isEditing ? 'Cancel' : 'Edit'}</span>
            </Button>
          </div>

          {isEditing && (
            <div className="border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
              <div className="mt-4 flex space-x-3">
                <Button onClick={handleSave}>Save Changes</Button>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Dietary Preferences */}
      <Card>
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dietary Preferences</h2>
          
          {!isEditing ? (
            <div className="flex flex-wrap gap-2">
              {user.dietaryPreferences.map((preference) => (
                <Tag key={preference} variant="dietary">
                  {preference}
                </Tag>
              ))}
              {user.dietaryPreferences.length === 0 && (
                <p className="text-gray-500">No preferences set</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {dietaryPreferences.map((preference) => (
                <button
                  key={preference}
                  onClick={() => togglePreference(preference)}
                  className={`p-2 rounded-md border text-left text-sm transition-colors ${
                    editData.dietaryPreferences.includes(preference)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-300 hover:border-primary/50'
                  }`}
                >
                  {preference}
                </button>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Health Goals */}
      <Card>
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Health Goals</h2>
          
          {!isEditing ? (
            <div className="flex flex-wrap gap-2">
              {user.healthGoals.map((goal) => (
                <Tag key={goal} variant="cuisine">
                  {goal}
                </Tag>
              ))}
              {user.healthGoals.length === 0 && (
                <p className="text-gray-500">No goals set</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {healthGoals.map((goal) => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`p-2 rounded-md border text-left text-sm transition-colors ${
                    editData.healthGoals.includes(goal)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-300 hover:border-primary/50'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Favorites */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Heart className="text-red-500" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Favorite Items</h2>
          </div>
          
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favorites.map((item) => (
                <div key={item.itemId} className="flex space-x-3 p-3 border border-gray-200 rounded-lg">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                    <span className="text-sm font-semibold text-primary">${item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="text-gray-300 mx-auto mb-2" size={32} />
              <p className="text-gray-500">No favorite items yet</p>
              <p className="text-sm text-gray-400">Heart items you love to save them here</p>
            </div>
          )}
        </div>
      </Card>

      {/* Recent Orders */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="text-gray-500" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
          </div>
          
          <div className="text-center py-8">
            <Clock className="text-gray-300 mx-auto mb-2" size={32} />
            <p className="text-gray-500">No orders yet</p>
            <p className="text-sm text-gray-400">Start ordering to see your history here</p>
          </div>
        </div>
      </Card>

      {/* Settings */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="text-gray-500" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Push Notifications</span>
              <button className="w-12 h-6 bg-primary rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Email Updates</span>
              <button className="w-12 h-6 bg-gray-300 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Location Services</span>
              <button className="w-12 h-6 bg-primary rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default UserProfile