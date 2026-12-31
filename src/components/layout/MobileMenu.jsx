import { motion, AnimatePresence } from 'framer-motion'
import {
  FaBriefcase,
  FaCertificate,
  FaCode,
  FaEnvelope,
  FaGraduationCap,
  FaHome,
  FaLaptopCode,
  FaTimes,
  FaUser,
} from 'react-icons/fa'
import LanguageToggle from '../common/LanguageToggle'
import { useLanguage } from '../../context/useLanguage'

const navIcons = {
  home: FaHome,
  about: FaUser,
  skills: FaCode,
  experience: FaBriefcase,
  projects: FaLaptopCode,
  education: FaGraduationCap,
  certificates: FaCertificate,
  contact: FaEnvelope,
}

const MobileMenu = ({ isOpen, onClose, navLinks, onNavClick }) => {
  const { t } = useLanguage()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          
          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-40 h-full w-80 max-w-[80%] bg-[#f6f7fd]/95 text-[#060714] backdrop-blur-xl shadow-2xl lg:hidden dark:bg-[#080514]/95 dark:text-[#f6f7fd]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-primary-500/15 dark:border-accent-500/25">
              <span className="text-xl font-bold gradient-text">{t('brand')}</span>
              <button
                onClick={onClose}
                className="p-2 text-slate-500 hover:text-[#060714] hover:bg-primary-500/10 rounded-lg transition-colors dark:text-[#b4b7d6] dark:hover:text-[#f6f7fd] dark:hover:bg-secondary-500/35"
                aria-label={t('controls.closeMenu')}
              >
                <FaTimes size={22} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col p-4 space-y-1">
              {navLinks.map((link, index) => {
                const LinkIcon = navIcons[link.id]

                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-slate-600 transition-all duration-200 hover:bg-primary-500/10 hover:text-[#060714] dark:text-[#c7cae6] dark:hover:bg-secondary-500/30 dark:hover:text-[#f6f7fd]"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavClick(link.id)
                    }}
                  >
                    <LinkIcon
                      className="shrink-0 text-lg text-primary-500/80 transition-colors group-hover:text-primary-500 dark:text-accent-400/80 dark:group-hover:text-accent-300"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </motion.a>
                )
              })}
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-primary-500/15 bg-primary-50/70 dark:border-accent-500/25 dark:bg-secondary-950/60">
              <LanguageToggle className="w-full" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
