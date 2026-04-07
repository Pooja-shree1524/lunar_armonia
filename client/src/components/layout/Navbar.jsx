import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '../ui'
import { useAuth } from '../../hooks/useAuth'

const MoonSVG = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="14" cy="14" r="13" fill="#EDE8F3" stroke="#8B7B9E" strokeWidth="0.5" />
    <path d="M18 6.5C13.5 7.5 10.5 11.5 11 16C11.5 20.5 15.5 23.5 20 23C16.5 24.5 12 24 8.5 21C4.5 17.5 4 11.5 7.5 7.5C10.5 4 15 3.5 18 6.5Z" fill="#8B7B9E" opacity="0.9" />
    <circle cx="19" cy="9" r="1.2" fill="#C4736A" opacity="0.6" />
    <circle cx="17" cy="18" r="0.8" fill="#8B7B9E" opacity="0.4" />
    <circle cx="21" cy="15" r="0.6" fill="#8B7B9E" opacity="0.3" />
  </svg>
)

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Conditions', href: '/conditions/pcos' },
    { label: 'Symptom Checker', href: '/symptom-checker' },
    { label: 'Resources', href: '/resources' },
  ]

  return (
    <nav className='bg-white border-b border-border sticky top-0 z-40'>
      <div className='container flex justify-between items-center h-20'>
        <Link to='/' className='font-heading text-2xl font-bold text-mauve flex items-center gap-2'>
          <MoonSVG /> Lunar <span className='text-mauve-light'>&nbsp;Arumonia</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className='hidden md:flex gap-8'>
          {navLinks.map(link => (
            <Link 
              key={link.href} 
              to={link.href}
              className={`font-medium transition-colors ${
                location.pathname === link.href 
                  ? 'text-rose' 
                  : 'text-text-mid hover:text-text-dark'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        <div className='flex gap-3'>
          {user ? (
            <>
              <Link to='/dashboard'>
                <Button variant='secondary' size='sm'>Dashboard</Button>
              </Link>
              <Button 
                variant='outline' 
                size='sm'
                onClick={logout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to='/login'>
                <Button variant='ghost' size='sm'>Login</Button>
              </Link>
              <Link to='/signup'>
                <Button size='sm'>Get Started</Button>
              </Link>
            </>
          )}
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className='md:hidden ml-4'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='md:hidden bg-cream border-t border-border p-4 flex flex-col gap-3'>
          {navLinks.map(link => (
            <Link 
              key={link.href}
              to={link.href}
              className='text-text-dark hover:text-rose transition-colors'
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
