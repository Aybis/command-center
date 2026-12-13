import * as React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock } from 'lucide-react'
import type { EdBoarder } from '@/data/hospitalData'
import { EdBoardersForecast } from '@/components/EdBoardersForecast'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface EdFlowViewProps {
  boarders: EdBoarder[]
  pendingAgentCount: number
  approvedAgentCount: number
  onPlaceBoarder: (id: string) => void
}

function formatWait(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

export function EdFlowView({
  boarders,
  pendingAgentCount,
  approvedAgentCount,
  onPlaceBoarder,
}: EdFlowViewProps) {
  const activeCount = boarders.filter((b) => b.status !== 'placed').length

  return (
    <PageReveal>
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            ED flow
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Emergency Department boarders awaiting inpatient placement, synced with Epic ADT.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="red">{activeCount} boarding now</Badge>
          <Badge tone="lavender">
            {boarders.filter((b) => b.status === 'bed-held').length} beds held by agent
          </Badge>
        </div>
      </SectionReveal>

      <SectionReveal>
        <EdBoardersForecast
          pendingCount={pendingAgentCount}
          approvedCount={approvedAgentCount}
          currentBoarders={Math.max(activeCount + 13, activeCount)}
        />
      </SectionReveal>

      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--color-rule)] bg-[var(--color-panel)] flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[var(--color-ink)]">
            Priority ED boarders queue
          </span>
          <span className="text-[12px] text-[var(--color-muted)]">
            Sorted by boarding duration
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-rule)] text-[12px] font-medium text-[var(--color-muted)] bg-[var(--color-panel)]/50">
                <th className="py-2.5 px-4">Patient</th>
                <th className="py-2.5 px-4">ESI</th>
                <th className="py-2.5 px-4">Chief complaint</th>
                <th className="py-2.5 px-4">Wait time</th>
                <th className="py-2.5 px-4">Target unit</th>
                <th className="py-2.5 px-4">Placement status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)] text-[13.5px]">
              {boarders.map((b, idx) => (
                <motion.tr
                  key={b.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.03, duration: 0.28 }}
                  className="hover:bg-[var(--color-panel)]/70 transition-colors"
                >
                  <td className="py-3 px-4 font-semibold text-[var(--color-ink)]">
                    {b.patientName}{' '}
                    <span className="font-normal text-[var(--color-muted)]">({b.age})</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge tone={b.esi <= 2 ? 'red' : 'yellow'}>ESI {b.esi}</Badge>
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text)]">
                    {b.chiefComplaint}
                    {b.isolation && (
                      <Badge tone="peach" className="ml-2">
                        {b.isolation}
                      </Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono-tech text-[var(--color-ink)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-muted)]" />
                      {formatWait(b.waitMinutes)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[var(--color-text)]">{b.targetUnitName}</td>
                  <td className="py-3 px-4">
                    {b.status === 'placed' ? (
                      <Badge tone="mint">
                        <CheckCircle2 className="w-3 h-3" />
                        Placed {b.assignedBedCode}
                      </Badge>
                    ) : b.status === 'bed-held' ? (
                      <Badge tone="lavender">Held · {b.assignedBedCode}</Badge>
                    ) : (
                      <Badge tone="neutral">Searching clean bed</Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {b.status === 'placed' ? (
                      <span className="text-[12px] text-[var(--color-muted)]">En route</span>
                    ) : (
                      <Button
                        size="xs"
                        variant={b.status === 'bed-held' ? 'primary' : 'secondary'}
                        onClick={() => onPlaceBoarder(b.id)}
                      >
                        {b.status === 'bed-held' ? 'Confirm placement' : 'Assign bed'}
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
