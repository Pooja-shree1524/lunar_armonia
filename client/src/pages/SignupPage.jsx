import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { useAuth } from '../hooks/useAuth'

const SignupPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', terms: false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required')
      return
    }
    
    if (!formData.terms) {
      setError('You must agree to the terms')
      return
    }

    setLoading(true)
    try {
      await signup(formData.name, formData.email, formData.password)
      navigate('/onboarding')
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center py-12 px-4'>
      <Card className='max-w-md w-full'>
        <h1 className='font-heading text-3xl font-bold text-text-dark mb-2'>Join Lunar Armonia</h1>
        <p className='text-text-mid mb-6'>Create your account to get started</p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {error && <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-soft text-sm'>{error}</div>}
          
          <Input 
            label='Full Name'
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder='Sarah Johnson'
          />
          
          <Input 
            label='Email'
            type='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            placeholder='you@example.com'
          />
          
          <Input 
            label='Password'
            type='password'
            name='password'
            value={formData.password}
            onChange={handleChange}
            placeholder='••••••••'
          />
          
          <label className='flex items-center gap-2 cursor-pointer'>
            <input 
              type='checkbox'
              name='terms'
              checked={formData.terms}
              onChange={handleChange}
              className='w-4 h-4 accent-rose'
            />
            <span className='text-sm text-text-mid'>I agree to the <a href='#' className='text-rose hover:underline'>Terms of Service</a></span>
          </label>
          
          <Button type='submit' fullWidth disabled={loading} className='w-full'>
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>

        <p className='text-center text-text-mid mt-6'>
          Already have an account? <Link to='/login' className='text-rose hover:underline'>Login</Link>
        </p>
      </Card>
    </div>
  )
}

export default SignupPage
