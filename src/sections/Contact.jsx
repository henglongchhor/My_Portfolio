import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationCircle,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhone,
} from 'react-icons/fa'
import Container from '../components/common/Container'
import SectionTitle from '../components/common/SectionTitle'
import { Confetti } from '@/components/motion-ui/confetti'
import { useLanguage } from '../context/useLanguage'

const CONFETTI_COLORS = ['#2a34bb', '#5c6be8', '#3e1a74', '#6826a6', '#c792f4']

const contactSchema = z.object({
  name: z.string().trim()
    .min(1, 'contact.nameRequired')
    .min(2, 'contact.nameMin')
    .max(60, 'contact.nameMax'),
  email: z.string().trim()
    .min(1, 'contact.emailRequired')
    .email('contact.emailInvalid'),
  message: z.string().trim()
    .min(1, 'contact.messageRequired')
    .min(10, 'contact.messageMin')
    .max(1000, 'contact.messageMax'),
})

const Contact = () => {
  const { t } = useLanguage()
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  const confettiRef = useRef(null)
  const toastTimerRef = useRef(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { name: '', email: '', message: '' },
  })

  const messageLength = useWatch({ control, name: 'message' })?.length ?? 0

  const handleValidSubmit = () => {
    confettiRef.current?.burst()
    setShowSuccessToast(true)
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setShowSuccessToast(false), 3000)
    reset()
  }

  useEffect(
    () => () => window.clearTimeout(toastTimerRef.current),
    []
  )

  const contactInfo = [
    { icon: FaEnvelope, label: t('contact.email'), value: 'henglongchhor@gmail.com' },
    { icon: FaPhone, label: t('contact.phone'), value: '+ (885) 17463243' },
    { icon: FaMapMarkerAlt, label: t('contact.location'), value: 'Phnom Penh, Cambodia' },
  ]

  const inputClassName = error => `
    w-full rounded-xl border bg-white/85 px-4 py-3.5 text-[#060714] outline-none
    transition-all duration-200 placeholder:text-gray-400 focus:ring-4
    dark:bg-[#010104]/75 dark:text-[#f6f7fd] dark:placeholder:text-[#767a9e]
    ${error
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10'
      : 'border-primary-500/20 focus:border-[var(--primary)] focus:ring-primary-500/15 dark:border-secondary-500/50 dark:focus:border-[var(--accent)] dark:focus:ring-accent-500/20'}
  `

  return (
    <section id="contact" className="section-padding">
      {showSuccessToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-[80] flex w-[calc(100%-2rem)] max-w-sm gap-3 rounded-2xl border border-emerald-500/25 bg-[#f6f7fd]/95 p-4 text-emerald-800 shadow-2xl shadow-[#010104]/30 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300 dark:bg-[#0c081a]/95 dark:text-emerald-300"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
            <FaCheckCircle />
          </div>
          <div className="min-w-0">
            <p className="font-semibold">{t('contact.validatedTitle')}</p>
            <p className="mt-1 text-base leading-relaxed text-slate-600 dark:text-[#b4b7d6]">
              {t('contact.validatedMessage')}
            </p>
          </div>
        </div>
      )}

      <Container>
        <SectionTitle
          badge={t('contact.badge')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-primary-500/15 bg-white/75 shadow-[0_30px_90px_rgba(42,52,187,0.14)] backdrop-blur-xl lg:grid-cols-[0.85fr_1.15fr] dark:border-accent-500/25 dark:bg-[#0c081a]/80 dark:shadow-[0_30px_90px_rgba(1,1,4,0.6)]">
          <aside className="relative overflow-hidden bg-linear-to-br from-primary-50 via-[#f6f7fd] to-accent-300/25 p-5 text-[#060714] sm:p-8 lg:p-10 dark:from-[#05030d] dark:via-secondary-950 dark:to-primary-950 dark:text-[#f6f7fd]">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent-500/25 blur-3xl" />

            <div className="relative">
              <span className="mb-5 inline-flex rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-base font-semibold uppercase tracking-[0.18em] text-primary-600 dark:border-accent-500/35 dark:bg-secondary-500/35 dark:text-accent-300">
                {t('contact.badge')}
              </span>
              <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('contact.heading')}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-slate-600 dark:text-[#b4b7d6]">{t('contact.description')}</p>

              <div className="mt-10 space-y-3">
                {contactInfo.map(info => (
                  <div
                    key={info.label}
                    className="group flex items-center gap-4 rounded-2xl border border-primary-500/15 bg-white/75 p-4 shadow-sm transition-colors hover:bg-white dark:border-accent-500/25 dark:bg-secondary-500/20 dark:shadow-none dark:hover:bg-secondary-500/35"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-500/15 text-[var(--primary)] transition-transform group-hover:scale-105 dark:bg-accent-500/25 dark:text-accent-300">
                      <info.icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-medium uppercase tracking-wider text-slate-500 dark:text-[#989cc2]">{info.label}</p>
                      <p className="mt-1 truncate font-medium text-[#060714] dark:text-[#f6f7fd]">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#060714] dark:text-[#f6f7fd]">
                  {t('contact.title')}
                </h3>
                <p className="mt-1 text-base text-slate-500 dark:text-[#b4b7d6]">{t('contact.requiredNote')}</p>
              </div>
              <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/12 text-[var(--primary)] dark:bg-accent-500/20 dark:text-accent-300 sm:flex">
                <FaPaperPlane size={19} />
              </div>
            </div>

            <form onSubmit={event => handleSubmit(handleValidSubmit)(event)} className="space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-base font-semibold text-slate-700 dark:text-[#d5d8f0]">
                  {t('contact.name')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={inputClassName(errors.name)}
                  placeholder={t('contact.namePlaceholder')}
                  {...register('name')}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-2 flex items-center gap-2 text-base text-red-500">
                    <FaExclamationCircle size={13} /> {t(errors.name.message)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-base font-semibold text-slate-700 dark:text-[#d5d8f0]">
                  {t('contact.email')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={inputClassName(errors.email)}
                  placeholder={t('contact.emailPlaceholder')}
                  {...register('email')}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-2 flex items-center gap-2 text-base text-red-500">
                    <FaExclamationCircle size={13} /> {t(errors.email.message)}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="contact-message" className="text-base font-semibold text-slate-700 dark:text-[#d5d8f0]">
                    {t('contact.message')}
                  </label>
                  <span className={`text-base ${messageLength > 1000 ? 'text-red-500' : 'text-slate-400 dark:text-[#989cc2]'}`}>
                    {messageLength}/1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows="5"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClassName(errors.message)} resize-none`}
                  placeholder={t('contact.messagePlaceholder')}
                  {...register('message')}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-2 flex items-center gap-2 text-base text-red-500">
                    <FaExclamationCircle size={13} /> {t(errors.message.message)}
                  </p>
                )}
              </div>

              <div className="relative pt-1">
                <Confetti
                  ref={confettiRef}
                  particleCount={40}
                  spread={110}
                  startVelocity={24}
                  colors={CONFETTI_COLORS}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[var(--primary)] bg-transparent px-5 py-3 text-base font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[#f6f7fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-60 dark:border-accent-500 dark:text-accent-300 dark:hover:bg-[var(--accent)] dark:hover:text-[#f6f7fd] dark:focus-visible:outline-[var(--accent)]"
                >
                  <span>{t('contact.send')}</span>
                  <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Contact
