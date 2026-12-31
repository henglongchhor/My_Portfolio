import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  icon = null,
  fullWidth = false,
  ...props 
}) => {
  const variants = {
    primary: 'bg-linear-to-r from-[var(--primary)] to-[var(--accent)] text-[#f6f7fd] hover:shadow-lg hover:shadow-accent-500/30 hover:scale-105',
    secondary: 'bg-primary-100 text-[#060714] hover:bg-primary-200 border border-primary-300/60 dark:bg-[var(--secondary)] dark:text-[#f6f7fd] dark:hover:bg-secondary-400/80 dark:border-accent-500/40',
    outline: 'border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[#f6f7fd] dark:border-accent-400 dark:text-accent-300 dark:hover:bg-[var(--accent)] dark:hover:border-[var(--accent)] dark:hover:text-[#f6f7fd]',
    ghost: 'text-slate-600 hover:text-[#060714] hover:bg-primary-100/70 dark:text-[#b4b7d6] dark:hover:text-[#f6f7fd] dark:hover:bg-secondary-500/30',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }

  const sizes = {
    sm: 'px-4 py-2 text-base',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      type={type}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        inline-flex items-center justify-center gap-2
        font-semibold rounded-lg
        transition-all duration-300
        disabled:opacity-60 disabled:cursor-not-allowed
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="inline-flex">{icon}</span>}
      {children}
    </button>
  )
}

export default Button
