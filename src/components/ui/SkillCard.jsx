const SkillCard = ({ skill }) => {
  const Icon = skill.icon

  return (
    <div className="glass-effect rounded-2xl p-5 transition-transform duration-300 hover:scale-105 sm:p-6">
      <div className={`mb-4 text-4xl ${skill.iconClass}`} aria-hidden="true">
        <Icon />
      </div>
      <h4 className="text-lg font-semibold mb-3">{skill.name}</h4>
      <div className="w-full bg-primary-100 rounded-full h-2.5 overflow-hidden dark:bg-secondary-900/70">
        <div 
          className="h-2.5 rounded-full bg-linear-to-r from-[var(--primary)] to-[var(--accent)] transition-all duration-1000"
          style={{ width: `${skill.level}%` }}
        />
      </div>
      <div className="text-right text-base text-slate-500 mt-1 dark:text-[#b4b7d6]">
        {skill.level}%
      </div>
    </div>
  )
}

export default SkillCard
