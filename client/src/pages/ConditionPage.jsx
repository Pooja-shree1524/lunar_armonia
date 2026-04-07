import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button, Card } from '../components/ui'

const ConditionPage = () => {
  const { slug } = useParams()

  const conditionData = {
    pcos: {
      name: 'PCOS (Polycystic Ovary Syndrome)',
      overview: 'PCOS is a hormonal disorder affecting women of reproductive age. It\'s characterized by elevated androgen levels and multiple cysts on the ovaries.',
      symptoms: ['Irregular periods', 'Excess hair growth', 'Acne', 'Weight gain', 'Fatigue', 'Hair thinning'],
      tests: ['17-Hydroxyprogesterone', 'Testosterone (Free)', 'Insulin', 'Glucose', 'Hemoglobin A1C'],
      treatment: 'Treatment often involves lifestyle Changes (diet, exercise), hormonal birth control, or anti-androgen medications.',
      diet: 'Low glycemic index foods, high fiber, lean proteins, healthy fats. Avoid refined carbohydrates and sugary drinks.',
      lifestyle: 'Regular exercise (150 min/week), stress management, adequate sleep (7-9 hours), weight management.'
    }
  }

  const data = conditionData[slug] || conditionData.pcos

  return (
    <div className='py-12'>
      <div className='container max-w-4xl'>
        <div className='mb-8'>
          <span className='text-5xl'>{data.icon}</span>
          <h1 className='font-heading text-4xl font-bold text-text-dark mt-4'>{data.name}</h1>
        </div>

        <Card className='mb-8'>
          <h2 className='font-heading text-2xl font-bold text-text-dark mb-4'>Overview</h2>
          <p className='text-text-dark'>{data.overview}</p>
        </Card>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
          <Card>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Common Symptoms</h3>
            <ul className='space-y-2'>
              {data.symptoms.map(sym => (
                <li key={sym} className='flex items-center gap-2 text-text-dark'>
                  <span>✓</span> {sym}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Recommended Tests</h3>
            <ul className='space-y-2'>
              {data.tests.map(test => (
                <li key={test} className='flex items-center gap-2 text-text-dark'>
                  <span>🔬</span> {test}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className='mb-8 bg-lavender'>
          <h3 className='font-heading font-bold text-text-dark mb-4'>Treatment Options</h3>
          <p className='text-text-dark'>{data.treatment}</p>
        </Card>

        <Card className='mb-8 bg-sage'>
          <h3 className='font-heading font-bold text-text-dark mb-4'>Diet & Nutrition</h3>
          <p className='text-text-dark'>{data.diet}</p>
        </Card>

        <Card className='mb-8 bg-blush'>
          <h3 className='font-heading font-bold text-text-dark mb-4'>Lifestyle Changes</h3>
          <p className='text-text-dark'>{data.lifestyle}</p>
        </Card>

        <Card>
          <h3 className='font-heading font-bold text-text-dark mb-4'>When to See a Doctor</h3>
          <ul className='space-y-2 text-text-dark'>
            <li>• Irregular or missed periods</li>
            <li>• Signs of excess androgen (unexplained hair growth, acne)</li>
            <li>• Difficulty conceiving</li>
            <li>• Significant weight gain</li>
          </ul>
        </Card>

        <div className='mt-12 text-center'>
          <p className='text-text-mid mb-4'>Not sure if this matches your symptoms?</p>
          <Link to='/symptom-checker'>
            <Button>Check My Symptoms</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ConditionPage
