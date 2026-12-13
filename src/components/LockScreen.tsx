import * as React from 'react'
import { motion } from 'framer-motion'
import { Check, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { STAFF_USERS } from '@/data/hospitalData'
import { Button } from '@/components/ui/button'

interface LockScreenProps {
  currentUser: (typeof STAFF_USERS)[number]
  onSelectUser: (user: (typeof STAFF_USERS)[number]) => void
  onUnlock: () => void
}

type AuthProvider = 'email' | 'google' | 'apple' | 'github'

/**
 * Login / Workstation Sign-In Page — Notion paper style with Email/Password + Google, Apple, GitHub SSO
 */
export function LockScreen({ currentUser, onUnlock }: LockScreenProps) {
  const [email, setEmail] = React.useState('maya.torres@ashfordregional.org')
  const [password, setPassword] = React.useState('••••••••••••')
  const [showPassword, setShowPassword] = React.useState(false)
  const [authState, setAuthState] = React.useState<'idle' | AuthProvider | 'done'>('idle')

  const handleLogin = (provider: AuthProvider) => {
    if (authState !== 'idle') return
    setAuthState(provider)
    setTimeout(() => {
      setAuthState('done')
      setTimeout(() => {
        onUnlock()
      }, 360)
    }, 420)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleLogin('email')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-[var(--color-warm)]/95 backdrop-blur-md overflow-y-auto"
    >
      {/* Subtle privacy pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06, duration: 0.32 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-canvas)] px-3.5 py-1.5 text-[12.5px] text-[var(--color-muted)] shadow-[var(--shadow-paper)]"
      >
        <Lock className="w-3.5 h-3.5 text-[#0075de]" />
        <span>Ashford Regional · Clinical Command Center</span>
      </motion.div>

      {/* Main Sign-in Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-[420px] rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-7 relative overflow-hidden"
      >
        {/* Small Notion-style black line-art companion peeking at top-right */}
        <motion.svg
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 0.8 }}
          transition={{ delay: 0.2, duration: 0.45, ease: [0.25, 1, 0.33, 1] }}
          className="absolute -top-1 right-4 w-16 h-12 pointer-events-none text-[var(--color-ink)]"
          viewBox="0 0 80 56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 54C16 36 26 24 40 24C54 24 64 36 64 54"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="40"
            cy="18"
            r="10"
            fill="var(--color-canvas)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M32 13C35 9 45 9 48 13" fill="currentColor" />
          <circle cx="36.5" cy="18" r="1.2" fill="currentColor" />
          <circle cx="43.5" cy="18" r="1.2" fill="currentColor" />
          <path
            d="M37.5 22C39 23.5 41 23.5 42.5 22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Brand Header */}
        <div className="flex items-center gap-2 mb-5">
          <div className="w-7 h-7 rounded-[7px] bg-[var(--color-ink)] text-[var(--color-canvas)] flex items-center justify-center font-bold text-[14px]">
            T
          </div>
          <span className="text-[15px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
            Tern
          </span>
        </div>

        <div className="mb-5">
          <h1 className="text-[24px] font-bold tracking-[-0.028em] text-[var(--color-ink)] leading-[30px]">
            Sign in to Tern
          </h1>
          <p className="text-[13.5px] text-[var(--color-muted)] mt-1">
            Welcome back, {currentUser.name.split(' ')[0]}. Enter your credentials or continue with SSO.
          </p>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="login-email"
              className="text-[12.5px] font-medium text-[var(--color-text)]"
            >
              Work email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@hospital.org"
                className="w-full h-[40px] pl-9 pr-3 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] focus:bg-[var(--color-canvas)] text-[14px] text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[#0075de] transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-[12.5px] font-medium text-[var(--color-text)]"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => handleLogin('email')}
                className="text-[12px] font-medium text-[#0075de] hover:text-[#005bab] cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-[40px] pl-9 pr-10 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] focus:bg-[var(--color-canvas)] text-[14px] text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[#0075de] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.div whileTap={{ scale: 0.985 }} className="pt-1">
            <Button
              type="submit"
              variant="primary"
              disabled={authState !== 'idle'}
              className="w-full h-[40px] text-[15px]"
            >
              {authState === 'done' ? (
                <motion.span
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Redirecting to Command Center...
                </motion.span>
              ) : authState === 'email' ? (
                'Signing in...'
              ) : (
                'Log in'
              )}
            </Button>
          </motion.div>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-[var(--color-rule)]" />
          <span className="text-[12px] text-[var(--color-muted)]">or continue with</span>
          <div className="h-px flex-1 bg-[var(--color-rule)]" />
        </div>

        {/* Social / Third-Party Sign-In Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Google */}
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="button"
              variant="outline"
              disabled={authState !== 'idle'}
              onClick={() => handleLogin('google')}
              className="w-full h-[38px] text-[13.5px] font-medium"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>{authState === 'google' ? '...' : 'Google'}</span>
            </Button>
          </motion.div>

          {/* Apple */}
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="button"
              variant="outline"
              disabled={authState !== 'idle'}
              onClick={() => handleLogin('apple')}
              className="w-full h-[38px] text-[13.5px] font-medium"
            >
              <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span>{authState === 'apple' ? '...' : 'Apple'}</span>
            </Button>
          </motion.div>

          {/* GitHub */}
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="button"
              variant="outline"
              disabled={authState !== 'idle'}
              onClick={() => handleLogin('github')}
              className="w-full h-[38px] text-[13.5px] font-medium"
            >
              <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
              <span>{authState === 'github' ? '...' : 'GitHub'}</span>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Editorial serif note per Notion design guide */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.18 }}
        className="font-serif-editorial text-[14px] text-[var(--color-muted)] mt-6 text-center max-w-[380px]"
      >
        “Every placement starts with clarity, not six phone calls.”
      </motion.p>
    </motion.div>
  )
}
