import React, { useState } from 'react'
import { Button, Card } from '../components/ui'

const SymptomCheckerPage = () => {
  const [step, setStep] = useState(1)
  const [selections, setSelections] = useState({
    symptoms: [],
    ratings: {},
    period: { lastDate: '', regularity: '' }
  })
  const [results, setResults] = useState(null)

  const symptoms = ['Fatigue', 'Weight Gain', 'Hair Loss', 'Irregular Period', 'Acne', 'Mood Swings', 'Brain Fog', 'Bloating', 'Hot Flashes', 'Night Sweats']

  const toggleSymptom = (symptom) => {
    setSelections(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }))
  }

  const setRating = (symptom, rating) => {
    setSelections(prev => ({
      ...prev,
      ratings: { ...prev.ratings, [symptom]: rating }
    }))
  }

  const handleNext = () => {
    setStep(step + 1)
  }

  const handleAnalyze = () => {
    // Simulate results
    setResults({
      topMatches: [
        { condition: 'PCOS', match: 85, reason: 'High correlation with symptoms' },
        { condition: 'Hypothyroidism', match: 72, reason: 'Several matching symptoms' },
        { condition: 'Hormone Imbalance', match: 68, reason: 'Common symptom pattern' }
      ],
      recommendedTests: ['Testosterone', 'FSH', 'LH', 'TSH', 'Insulin'],
      disclaimer: 'This is not a medical diagnosis. Please consult with a healthcare provider.'
    })
  }

  return (
    <div className='py-12'>
      <div className='container max-w-3xl'>
        <h1 className='font-heading text-4xl font-bold text-text-dark text-center mb-8'>Symptom Checker</h1>

        {!results ? (
          <Card>
            {step === 1 && (
              <div>
                <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Which symptoms are you experiencing?</h2>
                <div className='grid grid-cols-2 md:grid-cols-3 gap-3 mb-6'>
                  {symptoms.map(sym => (
                    <button
                      key={sym}
                      onClick={() => toggleSymptom(sym)}
                      className={`p-3 rounded-soft border-2 transition-colors text-sm ${
                        selections.symptoms.includes(sym)
                          ? 'border-rose bg-blush text-text-dark'
                          : 'border-border bg-white text-text-dark'
                      }`}
                    >
                      {sym}
                    </button>
                  ))}
                </div>
                <Button onClick={handleNext} className='w-full' disabled={selections.symptoms.length === 0}>
                  Continue
                </Button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Rate your symptoms</h2>
                <div className='space-y-6'>
                  {selections.symptoms.map(sym => (
                    <div key={sym}>
                      <p className='font-medium text-text-dark mb-2'>{sym}</p>
                      <div className='flex gap-2'>
                        {[1, 2, 3, 4, 5].map(rating => (
                          <button
                            key={rating}
                            onClick={() => setRating(sym, rating)}
                            className={`w-10 h-10 rounded-soft border-2 transition-colors ${
                              selections.ratings[sym] === rating
                                ? 'border-rose bg-rose text-white'
                                : 'border-border bg-white text-text-dark'
                            }`}
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className='flex gap-3 mt-8'>
                  <Button variant='outline' onClick={() => setStep(1)} className='flex-1'>Back</Button>
                  <Button onClick={handleNext} className='flex-1'>Next</Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Menstrual Pattern</h2>
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-medium text-text-dark mb-2'>Last Period Date</label>
                    <input 
                      type='date'
                      value={selections.period.lastDate}
                      onChange={(e) => setSelections(prev => ({
                        ...prev,
                        period: { ...prev.period, lastDate: e.target.value }
                      }))}
                      className='w-full px-4 py-2 border border-border rounded-soft'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-text-dark mb-2'>Cycle Regularity</label>
                    <select 
                      value={selections.period.regularity}
                      onChange={(e) => setSelections(prev => ({
                        ...prev,
                        period: { ...prev.period, regularity: e.target.value }
                      }))}
                      className='w-full px-4 py-2 border border-border rounded-soft'
                    >
                      <option value=''>Select...</option>
                      <option value='regular'>Regular (28-35 days)</option>
                      <option value='irregular'>Irregular</option>
                      <option value='very-irregular'>Very Irregular</option>
                      <option value='absent'>Absent</option>
                    </select>
                  </div>
                </div>
                <div className='flex gap-3 mt-8'>
                  <Button variant='outline' onClick={() => setStep(2)} className='flex-1'>Back</Button>
                  <Button onClick={handleAnalyze} className='flex-1'>Get Results</Button>
                </div>
              </div>
            )}
          </Card>
        ) : (
          <div className='space-y-6'>
            <Card className='bg-rose text-white'>
              <p className='text-sm opacity-90'>⚠️ Medical Disclaimer</p>
              <p className='text-sm mt-2'>{results.disclaimer}</p>
            </Card>

            <Card>
              <h2 className='font-heading font-bold text-text-dark mb-4'>Top Possible Causes</h2>
              <div className='space-y-4'>
                {results.topMatches.map((match, idx) => (
                  <div key={idx} className='border border-border rounded-soft p-4'>
                    <div className='flex justify-between items-start mb-2'>
                      <h3 className='font-heading font-bold text-text-dark'>{match.condition}</h3>
                      <span className='bg-blush text-text-dark px-3 py-1 rounded-full text-sm font-bold'>{match.match}% Match</span>
                    </div>
                    <p className='text-sm text-text-mid'>{match.reason}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className='font-heading font-bold text-text-dark mb-4'>Recommended Lab Tests</h2>
              <div className='flex flex-wrap gap-2'>
                {results.recommendedTests.map(test => (
                  <span key={test} className='bg-lavender text-text-dark px-3 py-2 rounded-soft text-sm'>
                    {test}
                  </span>
                ))}
              </div>
            </Card>

            <Button onClick={() => { setStep(1); setResults(null); }} className='w-full'>
              Check Again
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SymptomCheckerPage
