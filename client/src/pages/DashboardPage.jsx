import React, { useState } from 'react'
import { Button, Card, Badge } from '../components/ui'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const DashboardPage = () => {
  const [cyclePhase] = useState('Follicular')
  const healthScore = 72

  const chartData = [
    { date: '1', value: 45 },
    { date: '5', value: 52 },
    { date: '10', value: 48 },
    { date: '15', value: 65 },
    { date: '20', value: 58 },
    { date: '25', value: 71 },
    { date: '30', value: 72 },
  ]

  const cyclePhases = ['Menstrual', 'Follicular', 'Ovulatory', 'Luteal']
  const phaseColors = {
    Menstrual: 'bg-rose',
    Follicular: 'bg-lavender',
    Ovulatory: 'bg-sage',
    Luteal: 'bg-mauve'
  }

  return (
    <div className='py-12'>
      <div className='container'>
        <h1 className='font-heading text-4xl font-bold text-text-dark mb-8'>Your Hormonal Health Dashboard</h1>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          {/* Health Score */}
          <Card>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Health Score</h3>
            <div className='flex items-center justify-center mb-4'>
              <div className='relative w-32 h-32'>
                <svg className='w-full h-full transform -rotate-90'>
                  <circle cx='64' cy='64' r='56' fill='none' stroke='#EDD5E5' strokeWidth='8' />
                  <circle 
                    cx='64' 
                    cy='64' 
                    r='56' 
                    fill='none' 
                    stroke='#E8A0B4' 
                    strokeWidth='8'
                    strokeDasharray={`${2 * Math.PI * 56 * (healthScore / 100)} ${2 * Math.PI * 56}`}
                    strokeLinecap='round'
                  />
                </svg>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <span className='font-heading text-3xl font-bold text-text-dark'>{healthScore}</span>
                </div>
              </div>
            </div>
            <p className='text-center text-sm text-text-mid'>Great progress! 🎉</p>
          </Card>

          {/* Cycle Phase */}
          <Card>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Current Cycle Phase</h3>
            <div className='mb-4'>
              <div className={`${phaseColors[cyclePhase]} text-white rounded-soft py-8 text-center font-heading text-2xl font-bold`}>
                {cyclePhase}
              </div>
            </div>
            <p className='text-sm text-text-mid'>High energy & positive mood 💪</p>
          </Card>

          {/* Active Conditions */}
          <Card>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Active Conditions</h3>
            <div className='flex flex-wrap gap-2'>
              <Badge variant='info'>PCOS</Badge>
              <Badge variant='info'>Irregular Cycle</Badge>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className='mb-8'>
          <h3 className='font-heading font-bold text-text-dark mb-4'>Quick Actions</h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <Button variant='secondary' className='w-full'>📋 Log Symptoms</Button>
            <Button variant='secondary' className='w-full'>📄 Upload Lab Report</Button>
            <Button variant='secondary' className='w-full'>💬 Ask AI</Button>
          </div>
        </Card>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Symptom Trend */}
          <Card className='lg:col-span-2'>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Symptom Trend (Last 30 Days)</h3>
            <ResponsiveContainer width='100%' height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray='3 3' stroke='#EDD5E5' />
                <XAxis dataKey='date' stroke='#7A5C7A' />
                <YAxis stroke='#7A5C7A' />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FDF8F4', border: '1px solid #EDD5E5' }}
                />
                <Line type='monotone' dataKey='value' stroke='#E8A0B4' strokeWidth={2} dot={{ fill: '#E8A0B4' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Daily Tip */}
          <Card className='bg-gradient-to-br from-lavender to-blush'>
            <h3 className='font-heading font-bold text-text-dark mb-4'>Today's Tip</h3>
            <p className='text-text-dark mb-4'>
              You're in your Follicular phase! This is a great time for high-intensity workouts and creative projects.
            </p>
            <div className='space-y-2 text-sm text-text-mid'>
              <p>💧 Stay hydrated</p>
              <p>🥗 Eat iron-rich foods</p>
              <p>✨ Get creative!</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
