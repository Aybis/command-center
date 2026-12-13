import * as React from 'react'
import { motion } from 'framer-motion'
import { Clock, ShieldCheck, TrendingDown } from 'lucide-react'
import { FORECAST_12H, FORECAST_24H } from '@/data/hospitalData'
import { cn } from '@/lib/utils'

interface EdBoardersForecastProps {
  pendingCount: number
  approvedCount: number
  currentBoarders: number
}

export function EdBoardersForecast({
  pendingCount,
  approvedCount,
  currentBoarders,
}: EdBoardersForecastProps) {
  const [horizon, setHorizon] = React.useState<'12h' | '24h'>('12h')
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null)

  const baseData = horizon === '12h' ? FORECAST_12H : FORECAST_24H
  const data = React.useMemo(() => {
    const shift = Math.min(approvedCount * 2, 6)
    return baseData.map((pt, i) => ({
      ...pt,
      withPlan: i === 0 ? currentBoarders : Math.max(4, pt.withPlan - Math.floor(shift / 2)),
    }))
  }, [baseData, approvedCount, currentBoarders])

  const maxY = 30
  const chartW = 640
  const chartH = 190
  const padL = 32
  const padR = 16
  const padT = 18
  const padB = 28
  const plotW = chartW - padL - padR
  const plotH = chartH - padT - padB

  const xFor = (i: number) => padL + (i / (data.length - 1)) * plotW
  const yFor = (val: number) => padT + plotH - (val / maxY) * plotH
  const goalY = yFor(10)

  const withPlanPath = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.withPlan).toFixed(1)}`)
    .join(' ')

  const withoutPlanPath = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.withoutPlan).toFixed(1)}`)
    .join(' ')

  const boarderHoursAvoided = horizon === '12h' ? 153 + approvedCount * 12 : 284 + approvedCount * 18
  const waitingEnd = data[data.length - 1]?.withPlan ?? 7
  const withoutEnd = data[data.length - 1]?.withoutPlan ?? 18

  return (
    <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
            ED boarders, next {horizon === '12h' ? '12 hours' : '24 hours'}
          </h2>
          <p className="text-[13px] text-[var(--color-muted)] mt-0.5">
            Each bar is the gap the {pendingCount} pending agent actions close
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Legend */}
          <div className="flex items-center gap-3 text-[12px] text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0075de]" />
              With plan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-[var(--color-muted)]" />
              Without plan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--color-lavender)] border border-[#a361ff]/40" />
              Patients spared
            </span>
          </div>

          {/* 12h / 24h Toggle */}
          <div className="inline-flex rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-0.5">
            {(['12h', '24h'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={cn(
                  'px-2.5 py-1 rounded-[6px] text-[12px] font-medium cursor-pointer transition-colors',
                  horizon === h
                    ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-xs'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                )}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chart + Right Stats Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-9 overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="w-full min-w-[480px] h-auto select-none"
            role="img"
            aria-label="ED boarders forecast chart"
          >
            {/* Horizontal grid lines */}
            {[0, 10, 20, 30].map((v) => (
              <g key={v}>
                <line
                  x1={padL}
                  y1={yFor(v)}
                  x2={chartW - padR}
                  y2={yFor(v)}
                  stroke="var(--color-rule)"
                  strokeDasharray={v === 10 ? '4 4' : undefined}
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={yFor(v) + 4}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--color-muted)"
                >
                  {v}
                </text>
              </g>
            ))}

            {/* Goal zone shading (under 10 waiting) */}
            <rect
              x={padL}
              y={goalY}
              width={plotW}
              height={yFor(0) - goalY}
              fill="#03c1ba"
              fillOpacity="0.09"
            />
            <text
              x={padL + 8}
              y={goalY + 14}
              fontSize="10.5"
              fontWeight="500"
              fill="#047873"
            >
              Goal zone, under 10 waiting
            </text>

            {/* Patients spared vertical gap bars */}
            {data.map((pt, i) => {
              const x = xFor(i)
              const yTop = yFor(pt.withoutPlan)
              const yBot = yFor(pt.withPlan)
              const h = Math.max(0, yBot - yTop)
              const isHovered = hoveredIdx === i
              return (
                <g
                  key={pt.time}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x - 7}
                    y={yTop}
                    width={14}
                    height={h}
                    rx={4}
                    fill={isHovered ? '#a361ff' : '#eadbfa'}
                    fillOpacity={isHovered ? 0.55 : 0.85}
                  />
                  {/* X-axis label */}
                  <text
                    x={x}
                    y={chartH - 8}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--color-muted)"
                  >
                    {pt.time}
                  </text>
                </g>
              )
            })}

            {/* Without plan dashed line */}
            <path
              d={withoutPlanPath}
              fill="none"
              stroke="var(--color-muted)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* With plan solid Action Blue line */}
            <motion.path
              key={`line-${horizon}-${approvedCount}`}
              d={withPlanPath}
              fill="none"
              stroke="#0075de"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Points */}
            {data.map((pt, i) => (
              <g key={`pt-${pt.time}`}>
                <circle
                  cx={xFor(i)}
                  cy={yFor(pt.withoutPlan)}
                  r="3"
                  fill="var(--color-canvas)"
                  stroke="var(--color-muted)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={xFor(i)}
                  cy={yFor(pt.withPlan)}
                  r={hoveredIdx === i ? '4.5' : '3.5'}
                  fill="#0075de"
                  stroke="var(--color-canvas)"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Hover Tooltip inside SVG */}
            {hoveredIdx !== null && data[hoveredIdx] && (
              <g
                transform={`translate(${Math.min(
                  Math.max(xFor(hoveredIdx) - 56, padL),
                  chartW - 130
                )}, 6)`}
              >
                <rect
                  width="124"
                  height="38"
                  rx="6"
                  fill="var(--color-ink)"
                  opacity="0.94"
                />
                <text x="8" y="16" fontSize="10.5" fontWeight="600" fill="var(--color-canvas)">
                  {data[hoveredIdx].time} · {data[hoveredIdx].withPlan} with plan
                </text>
                <text x="8" y="30" fontSize="10" fill="#a5d4ff">
                  {data[hoveredIdx].withoutPlan - data[hoveredIdx].withPlan} fewer vs{' '}
                  {data[hoveredIdx].withoutPlan} baseline
                </text>
              </g>
            )}
          </svg>

          {/* Milestone pills under chart */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-lavender)] text-[#5b21b6] dark:text-[#d8b4fe] px-2.5 py-0.5 text-[11.5px] font-medium">
              6 placements land · 3p
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-tile-mint)] text-[#047873] dark:text-[#5eead4] px-2.5 py-0.5 text-[11.5px] font-medium">
              5 patients go home · 5p
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-secondary)] text-[var(--color-link-dark)] px-2.5 py-0.5 text-[11.5px] font-medium">
              17 fewer waiting at 6p peak
            </span>
          </div>
        </div>

        {/* Right Forecast Stat Column */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 flex-wrap">
          <div className="flex-1 min-w-[140px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5">
            <div className="flex items-center gap-1.5 text-[12px] text-[var(--color-muted)]">
              <TrendingDown className="w-3.5 h-3.5 text-[#0075de]" />
              Boarder hours avoided
            </div>
            <div className="text-[24px] font-bold tracking-[-0.025em] text-[var(--color-ink)] mt-1">
              {boarderHoursAvoided}
            </div>
            <div className="text-[11.5px] text-[var(--color-muted)]">
              next {horizon === '12h' ? '12 hours' : '24 hours'}
            </div>
          </div>

          <div className="flex-1 min-w-[140px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5">
            <div className="flex items-center gap-1.5 text-[12px] text-[var(--color-muted)]">
              <Clock className="w-3.5 h-3.5 text-[#a361ff]" />
              Waiting at {horizon === '12h' ? '2 AM' : '2 PM +1d'}
            </div>
            <div className="text-[24px] font-bold tracking-[-0.025em] text-[var(--color-ink)] mt-1">
              {waitingEnd}
            </div>
            <div className="text-[11.5px] text-[var(--color-muted)]">
              vs {withoutEnd} without plan
            </div>
          </div>

          <div className="flex-1 min-w-[140px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5">
            <div className="flex items-center gap-1.5 text-[12px] text-[var(--color-muted)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#03c1ba]" />
              Under goal from
            </div>
            <div className="text-[24px] font-bold tracking-[-0.025em] text-[var(--color-ink)] mt-1">
              6 PM
            </div>
            <div className="text-[11.5px] text-[var(--color-muted)]">
              never without plan
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
