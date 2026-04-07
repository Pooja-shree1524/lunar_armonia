import React from 'react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <footer className='bg-text-dark text-white mt-20 py-12'>
      <div className='container'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
          <div>
            <h3 className='font-heading text-xl font-bold mb-4'>� Lunar Arumonia</h3>
            <p className='text-sm opacity-80'>Know your hormones. Own your health.</p>
          </div>
          
          <div>
            <h4 className='font-semibold mb-4'>Product</h4>
            <ul className='space-y-2 text-sm opacity-80'>
              <li><Link to='/symptom-checker' className='hover:text-rose transition'>Symptom Checker</Link></li>
              <li><Link to='/conditions/pcos' className='hover:text-rose transition'>Conditions</Link></li>
              <li><Link to='/resources' className='hover:text-rose transition'>Resources</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className='font-semibold mb-4'>company</h4>
            <ul className='space-y-2 text-sm opacity-80'>
              <li><a href='#' className='hover:text-rose transition'>About</a></li>
              <li><a href='#' className='hover:text-rose transition'>Blog</a></li>
              <li><a href='#' className='hover:text-rose transition'>Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className='font-semibold mb-4'>Legal</h4>
            <ul className='space-y-2 text-sm opacity-80'>
              <li><a href='#' className='hover:text-rose transition'>Privacy</a></li>
              <li><a href='#' className='hover:text-rose transition'>Terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className='border-t border-text-mid pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-70'>
          <p>&copy; 2026 Lunar Arumonia. All rights reserved.</p>
          <div className='flex gap-4 mt-4 md:mt-0'>
            <a href='#' className='hover:text-rose transition'>Twitter</a>
            <a href='#' className='hover:text-rose transition'>Instagram</a>
            <a href='#' className='hover:text-rose transition'>Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
