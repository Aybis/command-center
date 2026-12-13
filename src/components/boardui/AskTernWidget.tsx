import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Sparkles } from 'lucide-react'
import type { HospitalUnit, AgentProposal, EdBoarder } from '@/data/hospitalData'

interface AskTernWidgetProps {
  units: HospitalUnit[]
  proposals: AgentProposal[]
  boarders: EdBoarder[]
}

const SUGGESTED_PROMPTS = [
  'Why is Telemetry 4E at 96%?',
  'Who can safely go home before 4 PM?',
  'Plan for the 6 PM admit surge',
]

/**
 * BoardUI Agentic Composer ("Ask Tern") with animated response cards
 */
export function AskTernWidget({ units, proposals, boarders }: AskTernWidgetProps) {
  const [query, setQuery] = React.useState('')
  const [history, setHistory] = React.useState<Array<{ id: number; q: string; a: string }>>([])

  const generateAnswer = (text: string): string => {
    const lower = text.toLowerCase()
    const tele = units.find((u) => u.id === 'telemetry-4e')
    const pendingCount = proposals.filter((p) => p.status === 'pending').length
    const waitingBoarders = boarders.filter((b) => b.status !== 'placed').length

    if (lower.includes('telemetry') || lower.includes('4e') || lower.includes('96%')) {
      const occ = tele?.beds.filter((b) => b.status === 'occupied').length ?? 46
      const total = tele?.beds.length ?? 48
      const pct = Math.round((occ / total) * 100)
      return `Telemetry 4E is at ${pct}% (${occ}/${total} beds) due to 2 delayed morning troponin clearances and 1 bed (4E-47) currently in EVS cleaning. Turnover Agent has elevated 4E-47 to STAT clean (~18 min ETA).`
    }
    if (lower.includes('home') || lower.includes('4 pm') || lower.includes('discharge')) {
      return `5 patients on Med-Surg 6W (6W-12, 6W-18, 6W-24, 6W-31, 6W-39) have signed orders and cleared labs. Approving "Fast-track 5 discharges on 6W" coordinates med-to-bed and transport to free 5 beds by 3:45 PM.`
    }
    if (lower.includes('6 pm') || lower.includes('surge') || lower.includes('plan')) {
      return `To stay under the 10-boarder goal zone through the 6 PM surge, approve the ${pendingCount} pending agent actions: 6 placements on 5W/6W, 5 fast-track discharges on 6W, and 2 float RNs to 5E. That avoids 153 boarder hours over the next 12h.`
    }
    return `Live board check: ${waitingBoarders} ED boarders active and ${pendingCount} agent proposals awaiting your sign-off. Med-Surg 5W and 6W have the highest immediate placement fit (94%).`
  }

  const handleSubmit = (promptText?: string) => {
    const q = (promptText ?? query).trim()
    if (!q) return
    const a = generateAnswer(q)
    setHistory((prev) => [{ id: Date.now(), q, a }, ...prev].slice(0, 3))
    setQuery('')
  }

  return (
    <div className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] p-5 flex flex-col gap-3.5">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-[8px] bg-[var(--color-lavender)] text-[#6d28d9] dark:text-[#d8b4fe] flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--color-ink)] leading-[20px]">
            Ask Tern
          </h2>
          <p className="text-[12.5px] text-[var(--color-muted)] mt-0.5">
            Plan, place or explain anything on the board
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
        className="flex items-center gap-2 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] px-3 py-1.5 focus-within:border-[#0075de] focus-within:bg-[var(--color-canvas)] transition-colors"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about beds, patients or plans"
          className="w-full bg-transparent text-[13.5px] text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none py-1"
        />
        <motion.button
          whileTap={{ scale: 0.92 }}
          type="submit"
          aria-label="Send prompt"
          className="w-7 h-7 rounded-[6px] bg-[#0075de] hover:bg-[#005bab] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </motion.button>
      </form>

      <div className="flex flex-col gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <motion.button
            key={prompt}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={() => handleSubmit(prompt)}
            className="text-left text-[12.5px] px-3 py-2 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)]/70 hover:bg-[var(--color-secondary)] hover:text-[var(--color-link-dark)] hover:border-[#0075de]/30 text-[var(--color-text)] notion-transition cursor-pointer"
          >
            {prompt}
          </motion.button>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {history.length > 0 && (
          <div className="pt-2 border-t border-[var(--color-rule)] flex flex-col gap-2.5">
            {history.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.25, 1, 0.33, 1] }}
                className="rounded-[8px] bg-[var(--color-pricing-wash)] border border-[#0075de]/15 p-3 text-[12.5px] leading-[18px]"
              >
                <div className="font-semibold text-[var(--color-ink)] mb-1">
                  {entry.q}
                </div>
                <div className="text-[var(--color-text)]">{entry.a}</div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
