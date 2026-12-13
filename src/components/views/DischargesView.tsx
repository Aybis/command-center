import * as React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, DoorOpen } from 'lucide-react'
import type { DischargeCase } from '@/data/hospitalData'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface DischargesViewProps {
  discharges: DischargeCase[]
  onCompleteDischarge: (id: string) => void
  onFastTrackAllReady: () => void
}

export function DischargesView({
  discharges,
  onCompleteDischarge,
  onFastTrackAllReady,
}: DischargesViewProps) {
  const readyCount = discharges.filter((d) => d.status === 'ready').length
  const completedCount = discharges.filter((d) => d.status === 'discharged').length

  return (
    <PageReveal>
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            Discharges
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Expected inpatient discharges coordinated by the Discharge Agent with pharmacy and transport.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          disabled={readyCount === 0}
          onClick={onFastTrackAllReady}
        >
          <DoorOpen className="w-4 h-4" />
          Fast-track {readyCount} ready discharges
        </Button>
      </SectionReveal>

      {/* Summary strip */}
      <SectionReveal className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] p-4 shadow-[var(--shadow-paper)]">
          <div className="text-[12.5px] text-[var(--color-muted)]">Ready for transport</div>
          <div className="text-[26px] font-bold text-[var(--color-ink)] mt-1">{readyCount}</div>
          <div className="text-[12px] text-[#047873] dark:text-[#5eead4] mt-0.5">
            Orders & labs cleared
          </div>
        </div>
        <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] p-4 shadow-[var(--shadow-paper)]">
          <div className="text-[12.5px] text-[var(--color-muted)]">Pending blockers</div>
          <div className="text-[26px] font-bold text-[var(--color-ink)] mt-1">
            {discharges.filter((d) => d.status === 'pending-transport' || d.status === 'pending-orders').length}
          </div>
          <div className="text-[12px] text-[var(--color-muted)] mt-0.5">
            Escort or med-to-bed queued
          </div>
        </div>
        <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] p-4 shadow-[var(--shadow-paper)]">
          <div className="text-[12.5px] text-[var(--color-muted)]">Completed this shift</div>
          <div className="text-[26px] font-bold text-[var(--color-ink)] mt-1">
            {26 + completedCount}
          </div>
          <div className="text-[12px] text-[var(--color-muted)] mt-0.5">of 64 expected today</div>
        </div>
      </SectionReveal>

      {/* Discharges list */}
      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-rule)] text-[12px] font-medium text-[var(--color-muted)] bg-[var(--color-panel)]">
                <th className="py-2.5 px-4">Patient</th>
                <th className="py-2.5 px-4">Bed / Unit</th>
                <th className="py-2.5 px-4">Target</th>
                <th className="py-2.5 px-4">Disposition</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)] text-[13.5px]">
              {discharges.map((d, idx) => (
                <motion.tr
                  key={d.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.03, duration: 0.28 }}
                  className="hover:bg-[var(--color-panel)]/70 transition-colors"
                >
                  <td className="py-3 px-4 font-semibold text-[var(--color-ink)]">
                    {d.patientName}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono-tech font-medium text-[var(--color-ink)]">
                      {d.bedCode}
                    </span>
                    <span className="text-[var(--color-muted)]"> · {d.unitName}</span>
                  </td>
                  <td className="py-3 px-4 font-mono-tech text-[var(--color-text)]">
                    {d.targetTime}
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text)]">{d.disposition}</td>
                  <td className="py-3 px-4">
                    {d.status === 'discharged' ? (
                      <Badge tone="mint">
                        <CheckCircle2 className="w-3 h-3" />
                        Discharged · EVS dispatched
                      </Badge>
                    ) : d.status === 'ready' ? (
                      <Badge tone="blue">Ready now</Badge>
                    ) : (
                      <Badge tone="yellow">{d.blocker ?? 'Pending'}</Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {d.status === 'discharged' ? (
                      <span className="text-[12px] text-[var(--color-muted)]">Done</span>
                    ) : (
                      <Button
                        size="xs"
                        variant={d.status === 'ready' ? 'primary' : 'outline'}
                        onClick={() => onCompleteDischarge(d.id)}
                      >
                        Discharge & clean
                      </Button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionReveal>
    </PageReveal>
  )
}
