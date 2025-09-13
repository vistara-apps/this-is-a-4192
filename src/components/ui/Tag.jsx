import React from 'react'

const Tag = ({ 
  children, 
  variant = 'default', 
  className = '', 
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium'
  
  const variants = {
    default: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    dietary: 'bg-green-100 text-green-800',
    cuisine: 'bg-blue-100 text-blue-800',
    selected: 'bg-primary text-white'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`
  
  return (
    <span className={classes} onClick={onClick} {...props}>
      {children}
    </span>
  )
}

export default Tag