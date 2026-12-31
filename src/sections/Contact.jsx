import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react'
import Container from '../components/common/Container'
import SectionTitle from '../components/common/SectionTitle'
import SocialLinks from '../components/common/SocialLinks'
import { Confetti } from '@/components/motion-ui/confetti'
import { useLanguage } from '../context/useLanguage'

const CONFETTI_COLORS = ['#2a34bb', '#5c6be8', '#3e1a74', '#6826a6', '#c792f4']

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'contact.nameRequired')
    .min(2, 'contact.nameMin')
    .max(60, 'contact.nameMax'),
  email: z
    .string()
    .trim()
    .min(1, 'contact.emailRequired')
    .email('contact.emailInvalid'),
  message: z
    .string()
    .trim()
    .min(1, 'contact.messageRequired')
    .min(10, 'contact.messageMin')
    .max(1000, 'contact.messageMax'),
})

const Contact = () => {
  const { t } = useLanguage()
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)
  const confettiRef = useRef(null)
  const toastTimerRef = useRef(null)
  const copyTimerRef = useRef(null)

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
    toastTimerRef.current = window.setTimeout(() => setShowSuccessToast(false), 4000)
    reset()
  }

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  useEffect(
    () => () => {
      window.clearTimeout(toastTimerRef.current)
      window.clearTimeout(copyTimerRef.current)
    },
    []
  )

  const contactInfo = [
    {
      key: 'email',
      icon: Mail,
      label: t('contact.email'),
      value: 'henglongchhor@gmail.com',
      href: 'mailto:henglongchhor@gmail.com',
      copyable: true,
    },
    {
      key: 'phone',
      icon: Phone,
      label: t('contact.phone'),
      value: '+ (885) 17463243',
      href: 'tel:+88517463243',
      copyable: true,
    },
    {
      key: 'location',
      icon: MapPin,
      label: t('contact.location'),
      value: 'Phnom Penh, Cambodia',
      href: null,
      copyable: false,
    },
  ]

  const inputClassName = error => `
    w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm sm:text-base text-[#060714] outline-none
    transition-all duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-4
    dark:bg-[#060510]/80 dark:text-[#f6f7fd] dark:placeholder:text-[#6f7499] dark:focus:bg-[#0a0817]
    ${
      error
        ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/10'
        : 'border-primary-500/15 hover:border-primary-500/30 focus:border-[var(--primary)] focus:ring-primary-500/12 dark:border-accent-500/25 dark:hover:border-accent-500/45 dark:focus:border-accent-400 dark:focus:ring-accent-500/15'
    }
  `

  return (
    <section id="contact" className="section-padding">
      {showSuccessToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-[80] flex w-[calc(100%-2rem)] max-w-sm items-start gap-3 rounded-2xl border border-emerald-500/25 bg-white/95 p-4 text-emerald-800 shadow-2xl shadow-[#010104]/15 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300 dark:bg-[#0c0a18]/95 dark:text-emerald-300 dark:shadow-[#010104]/50"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={18} strokeWidth={2} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{t('contact.validatedTitle')}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-[#b4b7d6]">
              {t('contact.validatedMessage')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccessToast(false)}
            aria-label={t('contact.dismiss')}
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <Container>
        <SectionTitle
          badge={t('contact.badge')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Info & Availability */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t('hero.available')}
              </span>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#060714] sm:text-3xl dark:text-[#f6f7fd]">
                {t('contact.heading')}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#b4b7d6]">
                {t('contact.description')}
              </p>
            </div>

            <div className="divide-y divide-primary-500/10 overflow-hidden rounded-2xl border border-primary-500/15 bg-white/80 shadow-[0_8px_30px_rgba(42,52,187,0.05)] backdrop-blur-xl dark:divide-accent-500/15 dark:border-accent-500/25 dark:bg-[#0c0a18]/80 dark:shadow-none">
              {contactInfo.map(info => {
                const Icon = info.icon
                const isCopied = copiedKey === info.key

                return (
                  <div
                    key={info.key}
                    className="group flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-primary-50/60 sm:px-5 sm:py-4 dark:hover:bg-secondary-500/15"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-[var(--primary)] transition-transform duration-200 group-hover:scale-105 dark:bg-accent-500/20 dark:text-accent-300">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#8e93b8]">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="mt-0.5 block truncate text-sm font-medium text-[#060714] transition-colors hover:text-[var(--primary)] sm:text-base dark:text-[#f6f7fd] dark:hover:text-accent-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-medium text-[#060714] sm:text-base dark:text-[#f6f7fd]">
                          {info.value}
                        </p>
                      )}
                    </div>

                    {info.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(info.key, info.value)}
                        aria-label={`${t('contact.copy')} ${info.label}`}
                        title={isCopied ? t('contact.copied') : t('contact.copy')}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition-all hover:border-primary-500/20 hover:bg-white hover:text-[var(--primary)] dark:text-[#8e93b8] dark:hover:border-accent-500/30 dark:hover:bg-secondary-500/30 dark:hover:text-accent-300"
                      >
                        {isCopied ? (
                          <Check size={15} className="text-emerald-500" />
                        ) : (
                          <Copy size={15} />
                        )}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="pt-1">
              <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#8e93b8]">
                {t('contact.connect')}
              </p>
              <SocialLinks iconSize={19} className="-ml-2 gap-1.5" />
            </div>
          </motion.aside>

          {/* Right Column: Clean Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary-500/15 bg-white/85 p-6 shadow-[0_14px_44px_rgba(42,52,187,0.08)] backdrop-blur-xl sm:p-8 lg:col-span-7 dark:border-accent-500/25 dark:bg-[#0c0a18]/85 dark:shadow-[0_20px_50px_rgba(1,1,4,0.45)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--accent)]" />

            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-[#060714] sm:text-xl dark:text-[#f6f7fd]">
                {t('contact.formTitle')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#8e93b8]">
                {t('contact.requiredNote')}
              </p>
            </div>

            <form
              onSubmit={event => handleSubmit(handleValidSubmit)(event)}
              className="space-y-5"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-[#d5d8f0]"
                  >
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
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500 sm:text-sm"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{t(errors.name.message)}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-[#d5d8f0]"
                  >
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
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500 sm:text-sm"
                    >
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{t(errors.email.message)}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-slate-700 dark:text-[#d5d8f0]"
                  >
                    {t('contact.message')}
                  </label>
                  <span
                    className={`text-xs tabular-nums ${
                      messageLength > 1000
                        ? 'font-medium text-red-500'
                        : 'text-slate-400 dark:text-[#8e93b8]'
                    }`}
                  >
                    {messageLength} / 1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClassName(errors.message)} resize-none`}
                  placeholder={t('contact.messagePlaceholder')}
                  {...register('message')}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500 sm:text-sm"
                  >
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{t(errors.message.message)}</span>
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
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[var(--primary)] to-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#f6f7fd] shadow-md shadow-primary-500/20 transition-all duration-200 hover:shadow-lg hover:shadow-accent-500/25 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base dark:focus-visible:outline-accent-400"
                >
                  <span>{t('contact.send')}</span>
                  <Send
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Contact
