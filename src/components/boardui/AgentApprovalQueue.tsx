import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BedDouble, CheckCircle2, ChevronRight, DoorOpen, Sparkles, Truck, Users } from 'lucide-react'
import type { AgentProposal } from '@/data/hospitalData'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface AgentApprovalQueueProps {
  proposals: AgentProposal[]
  onApprove: (id: string) => void
  onReview: (proposal: AgentProposal) => void
  onOpenInbox: () => void
}

function getAgentIcon(type: AgentProposal['agentType']) {
  switch (type) {
    case 'placement':
      return BedDouble
    case 'discharge':
      return DoorOpen
    case 'transfer':
      return Truck
    case 'staffing':
      return Users
    case 'turnover':
      return Sparkles
  }
}

/**
 * BoardUI Agent Approval Queue ("Needs your call")
 * Smooth Framer Motion layout transitions: approving the top card glides the next one up automatically.
 */
export function AgentApprovalQueue({
  proposals,
  onApprove,
  onReview,
  onOpenInbox,
}: AgentApprovalQueueProps) {
  const pending = proposals.filter((p) => p.status === 'pending')
  const visible = pending.slice(0, 3)

  return (
    <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5 flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
          Needs your call
        </h2>
        <motion.div
          key={pending.length}
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        >
          <Badge tone={pending.length > 0 ? 'lavender' : 'mint'}>
            <span
              className={cn(
                'w-1.5 h-1.5 rounded-full',
                pending.length > 0 ? 'bg-[#a361ff]' : 'bg-[#03c1ba]'
              )}
            />
            {pending.length} waiting
          </Badge>
        </motion.div>
      </div>

      {visible.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-5 text-center"
        >
          <CheckCircle2 className="w-6 h-6 text-[#03c1ba] mx-auto mb-2" />
          <div className="text-[14px] font-semibold text-[var(--color-ink)]">
            All caught up
          </div>
          <p className="text-[13px] text-[var(--color-muted)] mt-1">
            Agents are monitoring Epic ADT and will surface new plans as beds turn over.
          </p>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-2.5">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((item, idx) => {
              const Icon = getAgentIcon(item.agentType)
              const isTop = idx === 0
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 32, scale: 0.95 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 380, damping: 32 },
                    opacity: { duration: 0.22 },
                    x: { duration: 0.22 },
                  }}
                  className={cn(
                    'rounded-[10px] border p-3.5 transition-colors',
                    isTop
                      ? 'border-[#0075de]/35 bg-[var(--color-panel)] shadow-[var(--shadow-paper)]'
                      : 'border-[var(--color-rule)] bg-[var(--color-panel)]/70 hover:bg-[var(--color-panel)]'
                  )}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div
                        className={cn(
                          'w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 mt-0.5 border border-[var(--color-rule)] bg-[var(--color-canvas)]',
                          isTop && 'text-[#0075de]'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold leading-[19px] text-[var(--color-ink)]">
                          {item.title}
                        </div>
                        <div className="text-[12px] text-[var(--color-muted)] mt-0.5">
                          {item.agentName} · {item.timestamp}
                        </div>
                      </div>
                    </div>
                    <Badge tone={item.badgeTone} className="shrink-0">
                      {item.badgeText}
                    </Badge>
                  </div>

                  {isTop ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2 mt-3 pl-[42px]"
                    >
                      <motion.div whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => onApprove(item.id)}
                          className="px-3.5"
                        >
                          Approve
                        </Button>
                      </motion.div>
                      <motion.div whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onReview(item)}
                        >
                          Review
                        </Button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <div className="flex items-center justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => onReview(item)}
                        className="text-[12px] font-medium text-[var(--color-muted)] hover:text-[#0075de] cursor-pointer"
                      >
                        Inspect plan →
                      </button>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      <button
        type="button"
        onClick={onOpenInbox}
        className="w-full pt-1 flex items-center justify-center gap-1 text-[13px] font-medium text-[#0075de] hover:text-[#005bab] cursor-pointer"
      >
        Open agent inbox
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
