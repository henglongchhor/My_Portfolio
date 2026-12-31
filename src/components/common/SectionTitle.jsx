import React from 'react'

const SectionTitle = ({ 
  title, 
  subtitle, 
  centered = true,
  badge,
  className = '' 
}) => {
  return (
    <div className={`
      ${centered ? 'text-center' : ''}
      mb-8 sm:mb-10 lg:mb-12
      ${className}
    `}>
      {badge && (
        <span className="inline-block px-4 py-1.5 mb-4 text-base font-medium text-primary-500 bg-primary-500/10 border border-primary-500/25 rounded-full dark:text-accent-300 dark:bg-secondary-500/35 dark:border-accent-500/40">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-slate-600 max-w-2xl mx-auto text-lg dark:text-[#b4b7d6]">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
