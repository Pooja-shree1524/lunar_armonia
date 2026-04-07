import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { useAuth } from '../hooks/useAuth'

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!formData.email || !formData.password) {
      setError('Email and password are required')
      return
    }

    setLoading(true)
    try {
      await login(formData.email, formData.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center py-12 px-4'>
      <Card className='max-w-md w-full'>
        <h1 className='font-heading text-3xl font-bold text-text-dark mb-2'>Welcome Back</h1>
        <p className='text-text-mid mb-6'>Login to your Lunar Armonia account</p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {error && <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-soft text-sm'>{error}</div>}
          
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
          
          <Link to='#' className='text-sm text-rose hover:underline'>Forgot password?</Link>
          
          <Button type='submit' fullWidth disabled={loading} className='w-full'>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <p className='text-center text-text-mid mt-6'>
          Don't have an account? <Link to='/signup' className='text-rose hover:underline'>Sign up</Link>
        </p>
      </Card>
    </div>
  )
}

export default LoginPage
