import * as React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, UserPlus, Users } from 'lucide-react'
import type { StaffingShift } from '@/data/hospitalData'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface StaffingViewProps {
  staffing: StaffingShift[]
  floatPoolAvailable: number
  onAssignFloatRN: (unitId: string) => void
}

export function StaffingView({
  staffing,
  floatPoolAvailable,
  onAssignFloatRN,
}: StaffingViewProps) {
  return (
    <PageReveal>
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            Staffing
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Live RN-to-patient ratios across inpatient units and active float pool availability.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-pricing-wash)] px-4 py-2">
          <Users className="w-4 h-4 text-[#0075de]" />
          <span className="text-[13.5px] font-semibold text-[var(--color-ink)]">
            Float pool available: {floatPoolAvailable} RNs
          </span>
        </div>
      </SectionReveal>

      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-rule)] text-[12px] font-medium text-[var(--color-muted)] bg-[var(--color-panel)]">
                <th className="py-2.5 px-4">Unit</th>
                <th className="py-2.5 px-4">Active / Needed RNs</th>
                <th className="py-2.5 px-4">Current ratio</th>
                <th className="py-2.5 px-4">Target</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Float action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)] text-[13.5px]">
              {staffing.map((s, idx) => {
                const deficit = s.neededRNs - s.activeRNs
                return (
                  <motion.tr
                    key={s.unitId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + idx * 0.035, duration: 0.28 }}
                    className="hover:bg-[var(--color-panel)]/70 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <span className="font-semibold text-[var(--color-ink)]">{s.unitName}</span>
                      <span className="text-[var(--color-muted)] text-[12px] ml-1.5">
                        Floor {s.floor}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-[var(--color-ink)]">
                      {s.activeRNs} / {s.neededRNs}
                      {s.floatAssigned > 0 && (
                        <span className="ml-1.5 text-[11.5px] text-[#0075de]">
                          (+{s.floatAssigned} float)
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-[var(--color-text)]">
                      {s.ratioCurrent}
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-[var(--color-muted)]">
                      {s.ratioTarget}
                    </td>
                    <td className="py-3 px-4">
                      {deficit > 0 ? (
                        <Badge tone="yellow">
                          <AlertTriangle className="w-3 h-3" />
                          {s.alert ?? `Short ${deficit} RN`}
                        </Badge>
                      ) : (
                        <Badge tone="mint">On target</Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        size="xs"
                        variant={deficit > 0 ? 'primary' : 'outline'}
                        disabled={floatPoolAvailable <= 0}
                        onClick={() => onAssignFloatRN(s.unitId)}
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Float +1 RN
                      </Button>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </SectionReveal>
    </PageReveal>
  )
}
