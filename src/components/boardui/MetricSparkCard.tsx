import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MetricSparkCardProps {
  label: string
  value: string | number
  sublabel: string
  accentColor: string
  bars: number[]
  highlight?: boolean
  onClick?: () => void
  index?: number
}

/**
 * BoardUI KPI Metric Sparkline Card — with spring sparkline bars & hover lift
 */
export function MetricSparkCard({
  label,
  value,
  sublabel,
  accentColor,
  bars,
  highlight,
  onClick,
  index = 0,
}: MetricSparkCardProps) {
  const max = Math.max(...bars, 1)
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: [0.25, 1, 0.33, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        'text-left w-full rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] p-4 shadow-[var(--shadow-paper)] notion-transition hover:shadow-[var(--shadow-card-hover)] hover:border-[#0075de]/40 cursor-pointer flex flex-col justify-between gap-3',
        highlight && 'ring-1 ring-[#0075de]/20'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[13px] font-medium text-[var(--color-muted)] leading-[18px]">
          {label}
        </span>
        <div className="flex items-end gap-[2.5px] h-[22px] pt-1" aria-hidden="true">
          {bars.map((v, idx) => {
            const pct = Math.max(18, Math.round((v / max) * 100))
            const isLast = idx === bars.length - 1
            return (
              <motion.span
                key={idx}
                initial={{ height: '15%' }}
                animate={{ height: `${pct}%` }}
                transition={{
                  delay: 0.1 + idx * 0.03,
                  type: 'spring',
                  stiffness: 300,
                  damping: 26,
                }}
                className="w-[3.5px] rounded-full"
                style={{
                  backgroundColor: isLast ? accentColor : 'var(--color-rule)',
                  opacity: isLast ? 1 : 0.85,
                }}
              />
            )
          })}
        </div>
      </div>

      <div>
        <motion.div
          key={String(value)}
          initial={{ opacity: 0.6, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-[28px] font-bold leading-[32px] tracking-[-0.03em] text-[var(--color-ink)]"
        >
          {value}
        </motion.div>
        <div className="text-[12.5px] text-[var(--color-muted)] mt-1 leading-[16px]">
          {sublabel}
        </div>
      </div>
    </motion.button>
  )
}
