import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavigationHeader from './components/NavigationHeader'
import OnboardingFlow from './components/OnboardingFlow'
import HealthyFeed from './components/HealthyFeed'
import RestaurantMenu from './components/RestaurantMenu'
import GroupOrderFlow from './components/GroupOrderFlow'
import UserProfile from './components/UserProfile'
import { AppProvider } from './context/AppContext'

function App() {
  const [user, setUser] = useState(null)
  const [isOnboarded, setIsOnboarded] = useState(false)

  useEffect(() => {
    // Check if user has completed onboarding
    const savedUser = localStorage.getItem('vibebite_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsOnboarded(true)
    }
  }, [])

  const handleOnboardingComplete = (userData) => {
    setUser(userData)
    setIsOnboarded(true)
    localStorage.setItem('vibebite_user', JSON.stringify(userData))
  }

  if (!isOnboarded) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />
  }

  return (
    <AppProvider user={user}>
      <div className="min-h-screen bg-bg">
        <NavigationHeader />
        <main className="max-w-6xl mx-auto px-4 pb-20">
          <Routes>
            <Route path="/" element={<HealthyFeed />} />
            <Route path="/restaurant/:id" element={<RestaurantMenu />} />
            <Route path="/group-order/:id" element={<GroupOrderFlow />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App