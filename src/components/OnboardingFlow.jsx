import React, { useState } from 'react'
import { ChevronRight, Check } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import { dietaryPreferences, healthGoals } from '../data/mockData'

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(0)
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    dietaryPreferences: [],
    healthGoals: [],
    userId: Date.now().toString()
  })

  const steps = [
    {
      title: 'Welcome to VibeBite',
      subtitle: 'Your personalized healthy food discovery hub',
      component: WelcomeStep
    },
    {
      title: 'Tell us about yourself',
      subtitle: 'This helps us personalize your experience',
      component: PersonalInfoStep
    },
    {
      title: 'Dietary Preferences',
      subtitle: 'Select all that apply to you',
      component: DietaryStep
    },
    {
      title: 'Health Goals',
      subtitle: 'What are you looking to achieve?',
      component: HealthGoalsStep
    }
  ]

  const currentStep = steps[step]
  const StepComponent = currentStep.component

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(userData)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 0:
        return true
      case 1:
        return userData.name && userData.email
      case 2:
        return userData.dietaryPreferences.length > 0
      case 3:
        return userData.healthGoals.length > 0
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">V</span>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">{currentStep.title}</h1>
          <p className="text-gray-600">{currentStep.subtitle}</p>
        </div>

        <Card className="mb-6">
          <StepComponent userData={userData} setUserData={setUserData} />
        </Card>

        <div className="flex justify-between">
          {step > 0 && (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          <div className="flex-1" />
          <Button 
            onClick={handleNext} 
            disabled={!canProceed()}
            className="flex items-center space-x-2"
          >
            <span>{step === steps.length - 1 ? 'Get Started' : 'Next'}</span>
            <ChevronRight size={16} />
          </Button>
        </div>

        <div className="flex justify-center mt-6 space-x-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index <= step ? 'bg-primary' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const WelcomeStep = () => (
  <div className="text-center py-8">
    <div className="mb-6">
      <img 
        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop" 
        alt="Healthy food"
        className="w-32 h-32 rounded-xl object-cover mx-auto mb-4"
      />
    </div>
    <div className="space-y-4 text-left">
      <div className="flex items-start space-x-3">
        <Check className="text-primary mt-1" size={16} />
        <span className="text-sm text-gray-700">Discover personalized healthy meals</span>
      </div>
      <div className="flex items-start space-x-3">
        <Check className="text-primary mt-1" size={16} />
        <span className="text-sm text-gray-700">Coordinate group orders with friends</span>
      </div>
      <div className="flex items-start space-x-3">
        <Check className="text-primary mt-1" size={16} />
        <span className="text-sm text-gray-700">Find restaurants that match your goals</span>
      </div>
    </div>
  </div>
)

const PersonalInfoStep = ({ userData, setUserData }) => (
  <div className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
      <input
        type="text"
        value={userData.name}
        onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        placeholder="Enter your name"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
      <input
        type="email"
        value={userData.email}
        onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        placeholder="Enter your email"
      />
    </div>
  </div>
)

const DietaryStep = ({ userData, setUserData }) => {
  const togglePreference = (preference) => {
    setUserData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(preference)
        ? prev.dietaryPreferences.filter(p => p !== preference)
        : [...prev.dietaryPreferences, preference]
    }))
  }

  return (
    <div className="space-y-3">
      {dietaryPreferences.map((preference) => (
        <button
          key={preference}
          onClick={() => togglePreference(preference)}
          className={`w-full p-3 rounded-md border text-left transition-colors ${
            userData.dietaryPreferences.includes(preference)
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-gray-300 hover:border-primary/50'
          }`}
        >
          {preference}
        </button>
      ))}
    </div>
  )
}

const HealthGoalsStep = ({ userData, setUserData }) => {
  const toggleGoal = (goal) => {
    setUserData(prev => ({
      ...prev,
      healthGoals: prev.healthGoals.includes(goal)
        ? prev.healthGoals.filter(g => g !== goal)
        : [...prev.healthGoals, goal]
    }))
  }

  return (
    <div className="space-y-3">
      {healthGoals.map((goal) => (
        <button
          key={goal}
          onClick={() => toggleGoal(goal)}
          className={`w-full p-3 rounded-md border text-left transition-colors ${
            userData.healthGoals.includes(goal)
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-gray-300 hover:border-primary/50'
          }`}
        >
          {goal}
        </button>
      ))}
    </div>
  )
}

export default OnboardingFlow