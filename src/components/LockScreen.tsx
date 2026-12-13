import * as React from 'react'
import { motion } from 'framer-motion'
import { Check, CreditCard, Lock, ShieldCheck, UserRound } from 'lucide-react'
import { STAFF_USERS } from '@/data/hospitalData'
import { Button } from '@/components/ui/button'

interface LockScreenProps {
  currentUser: (typeof STAFF_USERS)[number]
  onSelectUser: (user: (typeof STAFF_USERS)[number]) => void
  onUnlock: () => void
}

/**
 * Animated Workstation Lock Screen — inspired by the Tern reel opening
 */
export function LockScreen({ currentUser, onSelectUser, onUnlock }: LockScreenProps) {
  const [unlocking, setUnlocking] = React.useState<'idle' | 'badge' | 'microsoft' | 'unlocked'>('idle')
  const [switchingUser, setSwitchingUser] = React.useState(false)

  const triggerUnlock = (method: 'badge' | 'microsoft') => {
    setUnlocking(method)
    setTimeout(() => {
      setUnlocking('unlocked')
      setTimeout(() => {
        onUnlock()
      }, 480)
    }, 520)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-[var(--color-warm)]/95 backdrop-blur-md"
    >
      {/* Subtle privacy banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.35 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-canvas)] px-3.5 py-1.5 text-[12.5px] text-[var(--color-muted)] shadow-[var(--shadow-paper)]"
      >
        <Lock className="w-3.5 h-3.5 text-[#0075de]" />
        <span>Patient details are hidden while this screen is locked</span>
      </motion.div>

      {/* Main Lock Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-[404px] rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-7 relative overflow-hidden"
      >
        {/* Small original Notion-style black line-art companion peeking at top-right */}
        <motion.svg
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 0.8 }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.25, 1, 0.33, 1] }}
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
          <circle cx="40" cy="18" r="10" fill="var(--color-canvas)" stroke="currentColor" strokeWidth="2" />
          <path d="M32 13C35 9 45 9 48 13" fill="currentColor" />
          <circle cx="36.5" cy="18" r="1.2" fill="currentColor" />
          <circle cx="43.5" cy="18" r="1.2" fill="currentColor" />
          <path d="M37.5 22C39 23.5 41 23.5 42.5 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>

        {/* Brand mark */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 rounded-[7px] bg-[var(--color-ink)] text-[var(--color-canvas)] flex items-center justify-center font-bold text-[14px]">
            T
          </div>
          <span className="text-[15px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
            Tern
          </span>
          <span className="text-[12px] text-[var(--color-muted)]">· Ashford Regional</span>
        </div>

        {/* Nurse identity */}
        <div className="flex flex-col items-center text-center mb-6">
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="w-16 h-16 rounded-full bg-[var(--color-secondary)] border-2 border-[#0075de]/25 text-[var(--color-link-dark)] flex items-center justify-center text-[20px] font-bold tracking-[-0.02em] mb-3"
          >
            {currentUser.initials}
          </motion.div>
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--color-ink)] leading-[28px]">
            {currentUser.name}
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-0.5">{currentUser.role}</p>
          <p className="text-[12px] text-[var(--color-muted)] mt-2 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#03c1ba]" />
            Locked after 15 minutes without activity
          </p>
        </div>

        {switchingUser ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2 mb-4"
          >
            <div className="text-[12px] font-medium text-[var(--color-muted)] mb-1">
              Select charge nurse workstation profile
            </div>
            {STAFF_USERS.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => {
                  onSelectUser(user)
                  setSwitchingUser(false)
                }}
                className="flex items-center gap-3 p-2.5 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] hover:border-[#0075de] text-left cursor-pointer transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-[var(--color-secondary)] text-[var(--color-link-dark)] font-semibold text-[13px] flex items-center justify-center shrink-0">
                  {user.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[var(--color-ink)]">
                    {user.name}
                  </div>
                  <div className="text-[12px] text-[var(--color-muted)] truncate">{user.role}</div>
                </div>
              </button>
            ))}
            <Button variant="ghost" size="sm" onClick={() => setSwitchingUser(false)} className="mt-1">
              Back
            </Button>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Badge tap card with subtle pulse */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              disabled={unlocking !== 'idle'}
              onClick={() => triggerUnlock('badge')}
              className="w-full rounded-[10px] border border-[#0075de]/25 bg-[var(--color-pricing-wash)] hover:bg-[var(--color-secondary)] p-3.5 flex items-center gap-3 text-left notion-transition cursor-pointer disabled:opacity-75 relative overflow-hidden"
            >
              <div className="relative w-10 h-10 rounded-[8px] bg-[#0075de] text-white flex items-center justify-center shrink-0">
                {unlocking === 'badge' && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={{ scale: 1.8, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 0.9 }}
                    className="absolute inset-0 rounded-[8px] bg-[#0075de]"
                  />
                )}
                <CreditCard className="w-5 h-5 relative z-10" />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-[var(--color-ink)]">
                  {unlocking === 'badge' ? 'Reading badge...' : 'Tap your badge on the reader'}
                </div>
                <div className="text-[12px] text-[var(--color-muted)]">
                  Fastest way back in · Badge {currentUser.badgeId}
                </div>
              </div>
            </motion.button>

            <div className="flex items-center gap-3 my-0.5">
              <div className="h-px flex-1 bg-[var(--color-rule)]" />
              <span className="text-[11.5px] text-[var(--color-muted)]">or</span>
              <div className="h-px flex-1 bg-[var(--color-rule)]" />
            </div>

            {/* Unlock with Microsoft SSO */}
            <motion.div whileTap={{ scale: 0.985 }}>
              <Button
                variant={unlocking === 'unlocked' ? 'primary' : 'outline'}
                onClick={() => triggerUnlock('microsoft')}
                disabled={unlocking !== 'idle'}
                className="w-full h-[40px]"
              >
                {unlocking === 'unlocked' ? (
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Unlocked
                  </motion.span>
                ) : (
                  <>
                    <span className="grid grid-cols-2 gap-[1.5px] w-3.5 h-3.5 shrink-0" aria-hidden="true">
                      <span className="bg-[#f64932]" />
                      <span className="bg-[#03c1ba]" />
                      <span className="bg-[#097fe8]" />
                      <span className="bg-[#ffb110]" />
                    </span>
                    {unlocking === 'microsoft' ? 'Verifying Microsoft SSO...' : 'Unlock with Microsoft'}
                  </>
                )}
              </Button>
            </motion.div>

            <button
              type="button"
              onClick={() => setSwitchingUser(true)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] py-1.5 cursor-pointer"
            >
              <UserRound className="w-3.5 h-3.5" />
              Switch user
            </button>
          </div>
        )}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-serif-editorial text-[14px] text-[var(--color-muted)] mt-6 text-center max-w-[380px]"
      >
        “Every placement starts with clarity, not six phone calls.”
      </motion.p>
    </motion.div>
  )
}
