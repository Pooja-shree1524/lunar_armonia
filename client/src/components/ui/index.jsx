import React from 'react'

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'font-medium rounded-soft transition-all duration-200 cursor-pointer border-0'
  
  const variants = {
    primary: 'bg-rose text-white hover:bg-mauve',
    secondary: 'bg-lavender text-text-dark hover:bg-lilac',
    outline: 'border-2 border-rose text-rose hover:bg-blush',
    ghost: 'text-rose hover:bg-blush'
  }
  
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white border border-border rounded-softer p-6 shadow-soft ${className}`}>
    {children}
  </div>
)

export const Input = ({ label, error, ...props }) => (
  <div className='w-full'>
    {label && <label className='block text-sm font-medium text-text-dark mb-2'>{label}</label>}
    <input 
      className={`w-full px-4 py-2 border rounded-soft focus:outline-none focus:ring-2 focus:ring-rose transition-all ${
        error ? 'border-red-400' : 'border-border'
      }`}
      {...props}
    />
    {error && <p className='text-red-500 text-xs mt-1'>{error}</p>}
  </div>
)

export const Badge = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'bg-lavender text-text-dark',
    success: 'bg-sage text-text-dark',
    warning: 'bg-rose text-white',
    info: 'bg-blush text-text-dark'
  }
  
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null
  
  return (
    <div className='fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50'>
      <Card className='max-w-md w-full mx-4'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-xl font-heading font-bold text-text-dark'>{title}</h2>
          <button onClick={onClose} className='text-text-mid hover:text-text-dark text-2xl leading-none'>×</button>
        </div>
        {children}
      </Card>
    </div>
  )
}

export const Toast = ({ message, type = 'info' }) => {
  const bgColor = {
    success: 'bg-sage',
    error: 'bg-rose',
    info: 'bg-lavender',
    warning: 'bg-blush'
  }
  
  return (
    <div className={`${bgColor[type]} text-text-dark px-4 py-3 rounded-soft shadow-soft flex items-center gap-3`}>
      <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
        <path fillRule='evenodd' d='M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 111.414 1.414L7.414 9l3.293 3.293a1 1 0 01-1.414 1.414l-4-4z' />
      </svg>
      {message}
    </div>
  )
}
