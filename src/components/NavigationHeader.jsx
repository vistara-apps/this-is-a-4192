import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, User, ShoppingCart, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'

const NavigationHeader = () => {
  const location = useLocation()
  const { cart } = useApp()

  const navItems = [
    { path: '/', icon: Home, label: 'Feed' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <div className="sticky top-0 z-50 bg-surface shadow-card">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="text-2xl font-semibold text-gray-900">VibeBite</span>
          </Link>

          <div className="flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              )
            })}
            
            <div className="relative">
              <button className="flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-gray-600 hover:text-primary hover:bg-primary/5 transition-colors">
                <ShoppingCart size={20} />
                <span className="text-xs font-medium">Cart</span>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavigationHeader