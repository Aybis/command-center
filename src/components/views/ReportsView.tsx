import * as React from 'react'
import { motion } from 'framer-motion'
import { Check, Download, FileText } from 'lucide-react'
import type { HospitalUnit } from '@/data/hospitalData'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Button } from '@/components/ui/button'

interface ReportsViewProps {
  units: HospitalUnit[]
  approvedActionsCount: number
  facilityName: string
}

export function ReportsView({
  units,
  approvedActionsCount,
  facilityName,
}: ReportsViewProps) {
  const [exported, setExported] = React.useState(false)

  const handleExport = () => {
    const lines = [
      `Tern Shift Handoff Report — ${facilityName}`,
      `Generated: Fri, Nov 20 · 2:40 PM`,
      `Agent Actions Approved This Shift: ${146 + approvedActionsCount}`,
      ``,
      `Unit Occupancy Breakdown:`,
      ...units.map((u) => {
        const occ = u.beds.filter((b) => b.status === 'occupied').length
        const pct = Math.round((occ / u.beds.length) * 100)
        return `- ${u.name}: ${occ}/${u.beds.length} (${pct}%)`
      }),
    ].join('\n')

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tern-shift-report-${facilityName.toLowerCase().replace(/\s+/g, '-')}.txt`
    a.click()
    URL.revokeObjectURL(url)
    setExported(true)
    setTimeout(() => setExported(false), 2500)
  }

  return (
    <PageReveal>
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            Shift reports
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Operational throughput, EVS turnover cycle times, and agent impact summary.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleExport}>
          {exported ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
          {exported ? 'Shift report downloaded' : 'Export shift handoff'}
        </Button>
      </SectionReveal>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { label: 'Avg ED boarding time', value: '4h 12m', note: '-38 min vs 7-day baseline' },
          { label: 'EVS bed turnover SLA', value: '41 min', note: 'Target ≤ 45 min · 92% met' },
          { label: 'Discharges before noon', value: '34%', note: '+9% since Discharge Agent live' },
          { label: 'Phone calls avoided', value: `${84 + approvedActionsCount * 4}`, note: 'Automated via Epic ADT' },
        ].map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + idx * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] p-4 shadow-[var(--shadow-paper)]"
          >
            <div className="text-[12.5px] text-[var(--color-muted)]">{card.label}</div>
            <div className="text-[26px] font-bold tracking-[-0.025em] text-[var(--color-ink)] mt-1">
              {card.value}
            </div>
            <div className="text-[12px] text-[#047873] dark:text-[#5eead4] mt-1">{card.note}</div>
          </motion.div>
        ))}
      </div>

      {/* Unit Performance Bars */}
      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-[#0075de]" />
          <h2 className="text-[16px] font-bold text-[var(--color-ink)]">
            Occupancy by hospital unit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
          {units.map((u) => {
            const occ = u.beds.filter((b) => b.status === 'occupied').length
            const pct = Math.round((occ / u.beds.length) * 100)
            const barColor =
              pct >= 95 ? '#f64932' : pct >= 90 ? '#ffb110' : '#0075de'
            return (
              <div key={u.id}>
                <div className="flex items-center justify-between text-[13px] mb-1">
                  <span className="font-medium text-[var(--color-ink)]">{u.name}</span>
                  <span className="font-mono-tech text-[var(--color-muted)]">
                    {occ}/{u.beds.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--color-warm)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: barColor }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </SectionReveal>

      {/* Editorial Handoff Note (Notion Lora serif voice) */}
      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-warm)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[12px] font-medium text-[var(--color-muted)] mb-1">
            Charge nurse shift note
          </div>
          <p className="font-serif-editorial text-[16px] leading-[24px] text-[var(--color-ink)] max-w-[640px]">
            “Med-Surg 5W and 6W absorbed the afternoon ED wave cleanly once the agent holds were approved. Night shift starts with Telemetry 4E stabilized and ICU buffer intact.”
          </p>
        </div>
        <span className="text-[12.5px] text-[var(--color-muted)] shrink-0">
          — Maya Torres, RN · 5W
        </span>
      </SectionReveal>
    </PageReveal>
  )
}
