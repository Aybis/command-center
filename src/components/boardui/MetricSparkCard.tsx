import * as React from 'react'
import { cn } from '@/lib/utils'

interface MetricSparkCardProps {
  label: string
  value: string | number
  sublabel: string
  accentColor: string
  bars: number[]
  highlight?: boolean
  onClick?: () => void
}

/**
 * BoardUI KPI Metric Sparkline Card — styled to Notion paper surfaces
 */
export function MetricSparkCard({
  label,
  value,
  sublabel,
  accentColor,
  bars,
  highlight,
  onClick,
}: MetricSparkCardProps) {
  const max = Math.max(...bars, 1)
  return (
    <button
      type="button"
      onClick={onClick}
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
              <span
                key={idx}
                className="w-[3.5px] rounded-full transition-all duration-300"
                style={{
                  height: `${pct}%`,
                  backgroundColor: isLast ? accentColor : 'var(--color-rule)',
                  opacity: isLast ? 1 : 0.85,
                }}
              />
            )
          })}
        </div>
      </div>

      <div>
        <div className="text-[28px] font-bold leading-[32px] tracking-[-0.03em] text-[var(--color-ink)]">
          {value}
        </div>
        <div className="text-[12.5px] text-[var(--color-muted)] mt-1 leading-[16px]">
          {sublabel}
        </div>
      </div>
    </button>
  )
}
