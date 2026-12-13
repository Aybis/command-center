import * as React from 'react'
import type { LiveAgent } from '@/data/hospitalData'
import { Badge } from '@/components/ui/badge'

interface AgentsLiveCardProps {
  agents: LiveAgent[]
  onSelectAgent: () => void
}

/**
 * BoardUI Live Agent Fleet Monitor ("Agents live")
 */
export function AgentsLiveCard({ agents, onSelectAgent }: AgentsLiveCardProps) {
  const activeCount = agents.filter((a) => a.status === 'active').length

  return (
    <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
          Agents live
        </h2>
        <Badge tone="mint">
          <span className="w-1.5 h-1.5 rounded-full bg-[#03c1ba] animate-pulse" />
          {activeCount} active
        </Badge>
      </div>

      <div className="divide-y divide-[var(--color-rule)]">
        {agents.map((agent) => (
          <button
            key={agent.id}
            type="button"
            onClick={onSelectAgent}
            className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--color-panel)] px-2 -mx-2 rounded-[6px] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor:
                    agent.status === 'active' ? '#03c1ba' : 'var(--color-muted)',
                }}
              />
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-[var(--color-ink)] leading-[18px]">
                  {agent.name}
                </div>
                <div className="text-[12px] text-[var(--color-muted)] truncate">
                  {agent.detail}
                </div>
              </div>
            </div>
            <span className="font-mono-tech text-[13px] font-medium text-[var(--color-ink)] bg-[var(--color-warm)] px-2 py-0.5 rounded-[6px] shrink-0">
              {agent.actionsToday}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
