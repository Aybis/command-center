import * as React from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import type { Bed, BedStatus, HospitalUnit } from '@/data/hospitalData'
import { BED_STATUS_META, LiveBedBoard } from '@/components/LiveBedBoard'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface BedBoardViewProps {
  units: HospitalUnit[]
  selectedUnitFilter: string
  onSelectUnitFilter: (unitId: string) => void
  onSelectBed: (bed: Bed) => void
  onUpdateBedStatus: (bedId: string, status: BedStatus) => void
}

export function BedBoardView({
  units,
  selectedUnitFilter,
  onSelectUnitFilter,
  onSelectBed,
  onUpdateBedStatus,
}: BedBoardViewProps) {
  const [search, setSearch] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<BedStatus | 'all'>('all')

  const filteredBeds = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    return units
      .filter((u) => selectedUnitFilter === 'all' || u.id === selectedUnitFilter)
      .flatMap((u) => u.beds)
      .filter((b) => (statusFilter === 'all' ? true : b.status === statusFilter))
      .filter((b) => {
        if (!q) return true
        return (
          b.code.toLowerCase().includes(q) ||
          b.unitName.toLowerCase().includes(q) ||
          (b.patientName?.toLowerCase().includes(q) ?? false) ||
          (b.diagnosis?.toLowerCase().includes(q) ?? false)
        )
      })
  }, [units, selectedUnitFilter, statusFilter, search])

  return (
    <PageReveal>
      <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-ink)] leading-[34px]">
            Bed board
          </h1>
          <p className="text-[14px] text-[var(--color-muted)] mt-1">
            Inspect unit capacity, release agent holds, or update EVS bed statuses in real time.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedUnitFilter}
            onChange={(e) => onSelectUnitFilter(e.target.value)}
            className="h-[36px] rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] px-3 text-[13.5px] text-[var(--color-text)] focus:outline-none focus:border-[#0075de]"
          >
            <option value="all">All 10 units</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.beds.length} beds)
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as BedStatus | 'all')}
            className="h-[36px] rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] px-3 text-[13.5px] text-[var(--color-text)] focus:outline-none focus:border-[#0075de]"
          >
            <option value="all">All statuses</option>
            <option value="occupied">Occupied</option>
            <option value="clean">Clean</option>
            <option value="held">Agent held</option>
            <option value="cleaning">Cleaning</option>
            <option value="blocked">Blocked</option>
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter bed or patient..."
              className="h-[36px] pl-8 pr-3 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] text-[13.5px] text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[#0075de] w-[200px]"
            />
          </div>
        </div>
      </SectionReveal>

      {/* Interactive visual grid */}
      <SectionReveal>
        <LiveBedBoard
          units={
            selectedUnitFilter === 'all'
              ? units
              : units.filter((u) => u.id === selectedUnitFilter)
          }
          onSelectBed={onSelectBed}
          onSelectUnit={(id) => onSelectUnitFilter(id === selectedUnitFilter ? 'all' : id)}
          compact={false}
        />
      </SectionReveal>

      {/* Detailed Bed Directory Table */}
      <SectionReveal className="rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--color-rule)] bg-[var(--color-panel)] flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[var(--color-ink)]">
            Bed roster ({filteredBeds.length})
          </span>
          <span className="text-[12px] text-[var(--color-muted)]">
            Showing first {Math.min(filteredBeds.length, 30)} matching beds
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-rule)] text-[12px] font-medium text-[var(--color-muted)] bg-[var(--color-panel)]/50">
                <th className="py-2.5 px-4">Bed</th>
                <th className="py-2.5 px-4">Unit</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Occupant / Note</th>
                <th className="py-2.5 px-4">Nurse</th>
                <th className="py-2.5 px-4 text-right">Quick action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)] text-[13.5px]">
              {filteredBeds.slice(0, 30).map((bed, idx) => {
                const meta = BED_STATUS_META[bed.status]
                const tone =
                  bed.status === 'clean'
                    ? 'mint'
                    : bed.status === 'held'
                      ? 'lavender'
                      : bed.status === 'cleaning'
                        ? 'yellow'
                        : bed.status === 'blocked'
                          ? 'red'
                          : 'neutral'
                return (
                  <motion.tr
                    key={bed.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.02, 0.35), duration: 0.25 }}
                    className="hover:bg-[var(--color-panel)]/70 transition-colors"
                  >
                    <td className="py-2.5 px-4 font-mono-tech font-medium text-[var(--color-ink)]">
                      <button
                        type="button"
                        onClick={() => onSelectBed(bed)}
                        className="hover:text-[#0075de] cursor-pointer"
                      >
                        {bed.code}
                      </button>
                    </td>
                    <td className="py-2.5 px-4 text-[var(--color-text)]">{bed.unitName}</td>
                    <td className="py-2.5 px-4">
                      <Badge tone={tone}>{meta.label}</Badge>
                    </td>
                    <td className="py-2.5 px-4 text-[var(--color-text)]">
                      {bed.patientName ? (
                        <span>
                          <span className="font-medium">{bed.patientName}</span>
                          <span className="text-[var(--color-muted)]"> · {bed.diagnosis}</span>
                        </span>
                      ) : bed.heldFor ? (
                        <span className="text-[#6d28d9] dark:text-[#d8b4fe]">{bed.heldFor}</span>
                      ) : bed.cleaningEtaMin ? (
                        <span className="text-[var(--color-muted)]">
                          EVS cleaning · ETA {bed.cleaningEtaMin}m
                        </span>
                      ) : bed.blockedReason ? (
                        <span className="text-[#c82510] dark:text-[#ff8a7a]">
                          {bed.blockedReason}
                        </span>
                      ) : (
                        <span className="text-[#047873] dark:text-[#5eead4]">Ready for placement</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-[var(--color-muted)]">
                      {bed.nurseAssigned ?? '—'}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {bed.status === 'cleaning' ? (
                        <Button
                          size="xs"
                          variant="secondary"
                          onClick={() => onUpdateBedStatus(bed.id, 'clean')}
                        >
                          Mark clean
                        </Button>
                      ) : bed.status === 'held' ? (
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => onUpdateBedStatus(bed.id, 'clean')}
                        >
                          Release hold
                        </Button>
                      ) : bed.status === 'blocked' ? (
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => onUpdateBedStatus(bed.id, 'cleaning')}
                        >
                          Send EVS
                        </Button>
                      ) : (
                        <Button size="xs" variant="ghost" onClick={() => onSelectBed(bed)}>
                          Details
                        </Button>
                      )}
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
