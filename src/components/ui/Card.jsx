import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card overflow-hidden'
  
  const variants = {
    default: 'p-4',
    restaurant: '',
    menuItem: 'p-4',
    profile: 'p-6'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card