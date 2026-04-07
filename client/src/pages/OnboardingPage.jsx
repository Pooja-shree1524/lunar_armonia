import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Badge } from '../components/ui'

import { useAuth } from '../hooks/useAuth'

const OnboardingPage = () => {
  const [step, setStep] = useState(1)
  const [selections, setSelections] = useState({
    conditions: [],
    symptoms: [],
    goals: []
  })
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()

  const conditions = ['PCOS', 'Hypothyroidism', 'Endometriosis', 'Menopause', 'PMS/PMDD', 'Hashimoto\'s', 'Fibroids', 'Adrenal Fatigue']
  const symptoms = ['Fatigue', 'Weight Gain', 'Hair Loss', 'Irregular Period', 'Acne', 'Mood Swings', 'Brain Fog', 'Bloating']
  const goals = ['Better Energy', 'Weight Management', 'Cycle Regularity', 'Mental Health', 'Skin Health']

  const toggleItem = (category, item) => {
    setSelections(prev => ({
      ...prev,
      [category]: prev[category].includes(item)
        ? prev[category].filter(i => i !== item)
        : [...prev[category], item]
    }))
  }

  const handleNext = () => {
    if (step === 4) {
      // Complete onboarding locally
      if (user) {
        updateUser({
          conditions: selections.conditions,
          symptoms: selections.symptoms,
          goals: selections.goals,
          onboardingDone: true,
        })
      }
      navigate('/dashboard')
      return
    }
    
    if (step < 4) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className='min-h-screen py-12 px-4'>
      <div className='container max-w-2xl'>
        <div className='mb-8'>
          <h1 className='font-heading text-4xl font-bold text-text-dark text-center'>Let's Get to Know You</h1>
          <p className='text-center text-text-mid mt-2'>Step {step} of 4</p>
          <div className='flex gap-2 mt-4'>
            {[1, 2, 3, 4].map(i => (
              <div 
                key={i}
                className={`h-2 flex-1 rounded-full transition-colors ${i <= step ? 'bg-rose' : 'bg-border'}`}
              ></div>
            ))}
          </div>
        </div>

        <Card>
          {step === 1 && (
            <div>
              <h2 className='font-heading text-2xl font-bold text-text-dark mb-4'>Select Your Conditions</h2>
              <div className='grid grid-cols-2 gap-3'>
                {conditions.map(cond => (
                  <button
                    key={cond}
                    onClick={() => toggleItem('conditions', cond)}
                    className={`p-3 rounded-soft border-2 transition-colors ${
                      selections.conditions.includes(cond)
                        ? 'border-rose bg-blush'
                        : 'border-border bg-white'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className='font-heading text-2xl font-bold text-text-dark mb-4'>What Symptoms Are You Experiencing?</h2>
              <div className='flex flex-wrap gap-2'>
                {symptoms.map(sym => (
                  <Badge
                    key={sym}
                    onClick={() => toggleItem('symptoms', sym)}
                    variant={selections.symptoms.includes(sym) ? 'warning' : 'default'}
                    className='cursor-pointer'
                  >
                    {sym}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className='font-heading text-2xl font-bold text-text-dark mb-4'>What Are Your Health Goals?</h2>
              <div className='space-y-3'>
                {goals.map(goal => (
                  <label key={goal} className='flex items-center gap-3 cursor-pointer'>
                    <input 
                      type='checkbox'
                      checked={selections.goals.includes(goal)}
                      onChange={() => toggleItem('goals', goal)}
                      className='w-5 h-5 accent-rose'
                    />
                    <span className='text-text-dark'>{goal}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className='text-center'>
              <h2 className='font-heading text-2xl font-bold text-text-dark mb-4'>You're All Set!</h2>
              <div className='bg-lavender rounded-softer p-6 mb-6'>
                <p className='text-text-dark mb-3'>
                  We'll use your preferences to personalize your Lunar Armonia experience.
                </p>
                <p className='text-sm text-text-mid'>You can update these anytime in Settings.</p>
              </div>
              <p className='text-text-mid mb-6'>Ready to explore your health dashboard?</p>
            </div>
          )}

          <div className='flex gap-3 mt-8'>
            <Button 
              variant='outline'
              onClick={handleBack}
              disabled={step === 1}
              className='flex-1'
            >
              Back
            </Button>
            <Button 
              onClick={handleNext}
              className='flex-1'
            >
              {step === 4 ? 'Go to Dashboard' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default OnboardingPage
