import { useLanguage } from '../../context/useLanguage'

const ProjectCard = ({ project }) => {
  const { localize, t } = useLanguage()

  return (
    <div className="glass-effect rounded-2xl overflow-hidden group hover:scale-105 transition-transform duration-300">
      <div className="relative overflow-hidden h-48 bg-linear-to-br from-primary-100 to-accent-300/30 dark:from-primary-950 dark:to-secondary-900">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#010104]/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
          {/* <div className="flex gap-3">
            <a href={project.demoLink} className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
              
            </a>
          </div> */}
        </div>
      </div>
      
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-slate-600 text-base mb-4 dark:text-[#b4b7d6]">{localize(project, 'description')}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-3 py-1 text-base font-medium text-primary-500 bg-primary-500/10 rounded-full border border-primary-500/25 dark:text-accent-300 dark:bg-secondary-500/35 dark:border-accent-500/35">
              {tech}
            </span>
          ))}
        </div>
        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center rounded-lg border-2 border-[var(--primary)] px-4 py-2 text-base font-semibold text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-[#f6f7fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] dark:border-accent-500 dark:text-accent-300 dark:hover:bg-[var(--accent)] dark:hover:text-[#f6f7fd] dark:focus-visible:outline-[var(--accent)]"
        >
          {t('projects.viewDemo')}
        </a>
      </div>
    </div>
  )
}

export default ProjectCard
