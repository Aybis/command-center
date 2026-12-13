import * as React from 'react'
import { motion } from 'framer-motion'
import type { Bed, BedStatus, HospitalUnit } from '@/data/hospitalData'
import { cn } from '@/lib/utils'

interface LiveBedBoardProps {
  units: HospitalUnit[]
  onSelectBed: (bed: Bed) => void
  onSelectUnit?: (unitId: string) => void
  compact?: boolean
}

export const BED_STATUS_META: Record<
  BedStatus,
  { label: string; color: string; dotClass: string }
> = {
  occupied: {
    label: 'Occupied',
    color: '#9ca3af',
    dotClass: 'bg-[#b5b7be] dark:bg-[#4c4f59]',
  },
  clean: {
    label: 'Clean',
    color: '#03c1ba',
    dotClass: 'bg-[#03c1ba]',
  },
  held: {
    label: 'Held',
    color: '#a361ff',
    dotClass: 'bg-[#a361ff]',
  },
  cleaning: {
    label: 'Cleaning',
    color: '#ffb110',
    dotClass: 'bg-[#ffb110]',
  },
  blocked: {
    label: 'Blocked',
    color: '#f64932',
    dotClass: 'bg-[#f64932]/75',
  },
}

export function LiveBedBoard({
  units,
  onSelectBed,
  onSelectUnit,
  compact = true,
}: LiveBedBoardProps) {
  const [activeFilter, setActiveFilter] = React.useState<BedStatus | 'all'>('all')

  const counts = React.useMemo(() => {
    const result: Record<BedStatus, number> = {
      occupied: 0,
      clean: 0,
      held: 0,
      cleaning: 0,
      blocked: 0,
    }
    units.forEach((u) => u.beds.forEach((b) => result[b.status]++))
    return result
  }, [units])

  return (
    <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
            Live bed board
          </h2>
          <p className="text-[13px] text-[var(--color-muted)] mt-0.5">
            Every staffed bed, by unit. Violet beds are held by an agent.
          </p>
        </div>

        {/* Interactive Status Legend */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(['occupied', 'clean', 'held', 'cleaning', 'blocked'] as BedStatus[]).map(
            (status) => {
              const meta = BED_STATUS_META[status]
              const isSelected = activeFilter === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() =>
                    setActiveFilter((prev) => (prev === status ? 'all' : status))
                  }
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] text-[12px] font-medium border transition-colors cursor-pointer',
                    isSelected
                      ? 'border-[#0075de] bg-[var(--color-secondary)] text-[var(--color-link-dark)]'
                      : 'border-transparent hover:bg-[var(--color-panel)] text-[var(--color-muted)]'
                  )}
                >
                  <span className={cn('w-2.5 h-2.5 rounded-[3px]', meta.dotClass)} />
                  <span>{meta.label}</span>
                  <span className="font-semibold text-[var(--color-ink)]">
                    {counts[status]}
                  </span>
                </button>
              )
            }
          )}
        </div>
      </div>

      {/* 10 Unit Cards Grid (5 across on desktop, 2 on tablet, 1 on mobile) */}
      <div
        className={cn(
          'grid gap-3',
          compact
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
        )}
      >
        {units.map((unit, unitIdx) => {
          const occupied = unit.beds.filter((b) => b.status === 'occupied').length
          const pct = Math.round((occupied / unit.beds.length) * 100)
          const isHot = pct >= 95
          const isWarm = pct >= 90 && pct < 95

          return (
            <motion.div
              key={unit.id}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.08 + unitIdx * 0.03,
                duration: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              className="rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-2.5 flex flex-col gap-2 hover:border-[#0075de]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() => onSelectUnit?.(unit.id)}
                  className="text-[12px] font-semibold text-[var(--color-ink)] hover:text-[#0075de] whitespace-nowrap truncate cursor-pointer text-left"
                >
                  {unit.shortName}
                </button>
                <span
                  className={cn(
                    'font-mono-tech text-[11px] font-semibold px-1 py-0.5 rounded-[4px] shrink-0',
                    isHot
                      ? 'bg-[#fdebe8] text-[#c82510] dark:bg-[#f64932]/20 dark:text-[#ff8a7a]'
                      : isWarm
                        ? 'bg-[#fff5dc] text-[#9a6700] dark:bg-[#ffb110]/20 dark:text-[#ffd166]'
                        : 'text-[var(--color-muted)]'
                  )}
                >
                  {pct}%
                </span>
              </div>

              {/* Bed squares matrix */}
              <div className="grid grid-cols-10 gap-[4px]">
                {unit.beds.map((bed) => {
                  const dimmed = activeFilter !== 'all' && bed.status !== activeFilter
                  const meta = BED_STATUS_META[bed.status]
                  return (
                    <button
                      key={bed.id}
                      type="button"
                      onClick={() => onSelectBed(bed)}
                      title={`${bed.code} · ${meta.label}${bed.patientName ? ` (${bed.patientName})` : ''}${bed.heldFor ? ` — ${bed.heldFor}` : ''}`}
                      className={cn(
                        'aspect-square w-full rounded-[3px] transition-all cursor-pointer hover:scale-125 hover:z-10 focus:outline-none focus:ring-2 focus:ring-[#0075de]',
                        meta.dotClass,
                        dimmed && 'opacity-20'
                      )}
                    />
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
