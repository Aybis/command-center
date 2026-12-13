import * as React from 'react'
import { motion } from 'framer-motion'
import { Ambulance, Check, Clock, X } from 'lucide-react'
import type { TransferRequest } from '@/data/hospitalData'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface TransfersViewProps {
  transfers: TransferRequest[]
  onUpdateTransfer: (id: string, status: 'accepted' | 'deferred') => void
}

export function TransfersView({ transfers, onUpdateTransfer }: TransfersViewProps) {
  return (
    <PageReveal>
      <SectionReveal>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
          Transfers
        </h1>
        <p className="text-[14px] text-[var(--color-muted)] mt-1">
          Regional inbound & outbound transfer requests triaged by the Transfer Agent.
        </p>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {transfers.map((tr, idx) => (
          <motion.div
            key={tr.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.06 + idx * 0.06, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[16px] font-bold text-[var(--color-ink)]">
                      {tr.patientName} ({tr.age})
                    </h3>
                    <Badge
                      tone={
                        tr.urgency === 'Urgent'
                          ? 'red'
                          : tr.urgency === 'Priority'
                            ? 'yellow'
                            : 'neutral'
                      }
                    >
                      {tr.urgency}
                    </Badge>
                  </div>
                  <p className="text-[13px] text-[var(--color-muted)] mt-0.5">
                    From {tr.fromFacility} → <strong className="text-[var(--color-ink)]">{tr.targetUnitName}</strong>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[12px] text-[var(--color-muted)]">
                  <Clock className="w-3.5 h-3.5" />
                  {tr.requestedAgo}
                </span>
              </div>

              <div className="mt-3 rounded-[8px] bg-[var(--color-panel)] border border-[var(--color-rule)] p-3">
                <div className="text-[13.5px] font-semibold text-[var(--color-ink)]">
                  {tr.diagnosis}
                </div>
                <p className="text-[12.5px] text-[var(--color-muted)] mt-1 leading-[18px]">
                  {tr.notes}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--color-rule)]">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--color-muted)]">
                <Ambulance className="w-3.5 h-3.5 text-[#0075de]" />
                {tr.transportMode}
              </span>

              {tr.status === 'pending' ? (
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onUpdateTransfer(tr.id, 'deferred')}
                  >
                    <X className="w-3.5 h-3.5" />
                    Defer
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => onUpdateTransfer(tr.id, 'accepted')}
                  >
                    <Check className="w-3.5 h-3.5" />
                    Accept transfer
                  </Button>
                </div>
              ) : (
                <Badge tone={tr.status === 'accepted' ? 'mint' : 'neutral'}>
                  {tr.status === 'accepted' ? 'Accepted · Bed reserved' : 'Deferred'}
                </Badge>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </PageReveal>
  )
}
