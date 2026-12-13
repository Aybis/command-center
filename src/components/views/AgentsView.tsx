import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Pause, Play, Sparkles, X } from 'lucide-react'
import type { AgentProposal, LiveAgent } from '@/data/hospitalData'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface AgentsViewProps {
  proposals: AgentProposal[]
  agents: LiveAgent[]
  onApproveProposal: (id: string) => void
  onDismissProposal: (id: string) => void
  onReviewProposal: (proposal: AgentProposal) => void
  onToggleAgentStatus: (agentId: string) => void
}

export function AgentsView({
  proposals,
  agents,
  onApproveProposal,
  onDismissProposal,
  onReviewProposal,
  onToggleAgentStatus,
}: AgentsViewProps) {
  const [filter, setFilter] = React.useState<'pending' | 'approved' | 'all'>('pending')

  const filtered = proposals.filter((p) => {
    if (filter === 'all') return true
    return p.status === filter
  })

  const pendingCount = proposals.filter((p) => p.status === 'pending').length
  const approvedCount = proposals.filter((p) => p.status === 'approved').length

  return (
    <PageReveal className="gap-6">
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            Agent inbox & fleet
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Review autonomous clinical flow proposals or adjust agent autonomy rules.
          </p>
        </div>

        <div className="inline-flex rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-0.5 self-start">
          {(
            [
              { id: 'pending', label: `Needs call (${pendingCount})` },
              { id: 'approved', label: `Approved (${approvedCount})` },
              { id: 'all', label: 'All' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'px-3 py-1.5 rounded-[6px] text-[13px] font-medium cursor-pointer transition-colors',
                filter === tab.id
                  ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </SectionReveal>

      {/* Proposals List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 flex flex-col gap-3">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-8 text-center"
            >
              <CheckCircle2 className="w-7 h-7 text-[#03c1ba] mx-auto mb-2" />
              <div className="text-[15px] font-semibold text-[var(--color-ink)]">
                No proposals in this view
              </div>
              <p className="text-[13px] text-[var(--color-muted)] mt-1">
                Agents continuously analyze Epic ADT events and will notify you when action is needed.
              </p>
            </motion.div>
          ) : (
            <AnimatePresence initial={false} mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 28, scale: 0.96 }}
                  transition={{
                    delay: Math.min(idx * 0.04, 0.2),
                    duration: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5"
                >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-[16px] font-bold text-[var(--color-ink)]">
                        {item.title}
                      </h3>
                      <Badge tone={item.badgeTone}>{item.badgeText}</Badge>
                      {item.status === 'approved' && (
                        <Badge tone="mint">Approved {item.approvedAt}</Badge>
                      )}
                      {item.status === 'dismissed' && <Badge tone="neutral">Dismissed</Badge>}
                    </div>
                    <p className="text-[12.5px] text-[var(--color-muted)] mt-0.5">
                      {item.agentName} · {item.timestamp}
                    </p>
                  </div>
                </div>

                <p className="text-[14px] text-[var(--color-text)] mt-3 leading-[21px]">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5 text-[13px] text-[var(--color-muted)]">
                  {item.rationale.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0075de] mt-1.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {item.status === 'pending' && (
                  <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-[var(--color-rule)]">
                    <Button size="sm" variant="primary" onClick={() => onApproveProposal(item.id)}>
                      <Check className="w-3.5 h-3.5" />
                      Approve & execute
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => onReviewProposal(item)}>
                      Inspect details
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDismissProposal(item.id)}
                      className="ml-auto text-[var(--color-muted)]"
                    >
                      <X className="w-3.5 h-3.5" />
                      Dismiss
                    </Button>
                  </div>
                )}
              </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Right: Active Agent Fleet Controls */}
        <SectionReveal className="lg:col-span-4 rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#a361ff]" />
            <h2 className="text-[16px] font-bold text-[var(--color-ink)]">Agent fleet</h2>
          </div>

          <div className="flex flex-col gap-3">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor:
                          agent.status === 'active' ? '#03c1ba' : 'var(--color-muted)',
                      }}
                    />
                    <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                      {agent.name}
                    </span>
                  </div>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => onToggleAgentStatus(agent.id)}
                  >
                    {agent.status === 'active' ? (
                      <>
                        <Pause className="w-3 h-3" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" /> Resume
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-[12.5px] text-[var(--color-muted)] mt-1.5 leading-[17px]">
                  {agent.role}
                </p>
                <div className="flex items-center justify-between text-[11.5px] text-[var(--color-muted)] mt-2.5 pt-2 border-t border-[var(--color-rule)]">
                  <span>{agent.autonomy}</span>
                  <span className="font-mono-tech font-medium text-[var(--color-ink)]">
                    {agent.actionsToday} actions · {agent.avgConfidence}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </PageReveal>
  )
}
