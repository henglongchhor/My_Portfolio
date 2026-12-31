
import { useLanguage } from '../../context/useLanguage'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="relative z-10 bg-[#f6f7fd]/70 border-t border-primary-500/15 backdrop-blur-sm transition-colors duration-300 dark:bg-[#010104]/80 dark:border-accent-500/25">
      <div className="container-custom py-8 sm:py-10 lg:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold gradient-text">{t('brand')}</h3>
            <p className="text-slate-600 mt-2 dark:text-[#b4b7d6]">
              {t('footer.tagline')}
            </p>
          </div>

          <div className="text-center md:text-right text-slate-600 text-base dark:text-[#b4b7d6]">
            <p>&copy; {currentYear} {t('hero.name')}. {t('footer.rights')}</p>
            
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
