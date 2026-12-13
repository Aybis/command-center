import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Search } from 'lucide-react'
import {
  createInitialUnits,
  FACILITIES,
  INITIAL_DISCHARGES,
  INITIAL_ED_BOARDERS,
  INITIAL_LIVE_AGENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROPOSALS,
  INITIAL_STAFFING,
  INITIAL_TRANSFERS,
  STAFF_USERS,
  type AgentProposal,
  type Bed,
  type BedStatus,
  type NavTab,
} from '@/data/hospitalData'
import { LockScreen } from '@/components/LockScreen'
import { Sidebar } from '@/components/Sidebar'
import { TopNav } from '@/components/TopNav'
import { MetricSparkCard } from '@/components/boardui/MetricSparkCard'
import { AgentApprovalQueue } from '@/components/boardui/AgentApprovalQueue'
import { AskTernWidget } from '@/components/boardui/AskTernWidget'
import { AgentsLiveCard } from '@/components/boardui/AgentsLiveCard'
import { LiveBedBoard, BED_STATUS_META } from '@/components/LiveBedBoard'
import { EdBoardersForecast } from '@/components/EdBoardersForecast'
import { BedBoardView } from '@/components/views/BedBoardView'
import { EdFlowView } from '@/components/views/EdFlowView'
import { DischargesView } from '@/components/views/DischargesView'
import { TransfersView } from '@/components/views/TransfersView'
import { StaffingView } from '@/components/views/StaffingView'
import { AgentsView } from '@/components/views/AgentsView'
import { ReportsView } from '@/components/views/ReportsView'
import { Dialog } from '@/components/ui/dialog'
import { PageReveal, SectionReveal } from '@/components/motion/MotionPrimitives'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function App() {
  const [locked, setLocked] = React.useState(true)
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light')
  const [activeTab, setActiveTab] = React.useState<NavTab>('command')
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false)
  const [facility, setFacility] = React.useState(FACILITIES[0])
  const [currentUser, setCurrentUser] = React.useState(STAFF_USERS[0])

  // Live clinical state
  const [units, setUnits] = React.useState(() => createInitialUnits())
  const [proposals, setProposals] = React.useState(INITIAL_PROPOSALS)
  const [agents, setAgents] = React.useState(INITIAL_LIVE_AGENTS)
  const [boarders, setBoarders] = React.useState(INITIAL_ED_BOARDERS)
  const [discharges, setDischarges] = React.useState(INITIAL_DISCHARGES)
  const [transfers, setTransfers] = React.useState(INITIAL_TRANSFERS)
  const [staffing, setStaffing] = React.useState(INITIAL_STAFFING)
  const [floatPool, setFloatPool] = React.useState(4)
  const [notifications, setNotifications] = React.useState(INITIAL_NOTIFICATIONS)

  // KPIs tracked dynamically
  const [edBoardersCount, setEdBoardersCount] = React.useState(23)
  const [dischargedCount, setDischargedCount] = React.useState(27)
  const [agentActionsTotal, setAgentActionsTotal] = React.useState(146)

  // UI state / modals
  const [unitFilter, setUnitFilter] = React.useState<string>('all')
  const [selectedBed, setSelectedBed] = React.useState<Bed | null>(null)
  const [reviewProposal, setReviewProposal] = React.useState<AgentProposal | null>(null)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [autoLockMinutes, setAutoLockMinutes] = React.useState(15)
  const [soundAlerts, setSoundAlerts] = React.useState(true)
  const [toast, setToast] = React.useState<string | null>(null)

  const showToast = React.useCallback((message: string) => {
    setToast(message)
  }, [])

  React.useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  // Reset scroll to top on tab switch
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [activeTab])

  // Apply theme class to <html>
  React.useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  // Global Cmd+K search shortcut
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (!locked) setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [locked])

  // Derived hospital metrics
  const bedTotals = React.useMemo(() => {
    let total = 0
    let occupied = 0
    let clean = 0
    let held = 0
    let cleaning = 0
    units.forEach((u) =>
      u.beds.forEach((b) => {
        total++
        if (b.status === 'occupied') occupied++
        if (b.status === 'clean') clean++
        if (b.status === 'held') held++
        if (b.status === 'cleaning') cleaning++
      })
    )
    return {
      total,
      occupied,
      clean,
      held,
      cleaning,
      ready: clean + held,
      occupancyPct: Math.round((occupied / Math.max(total, 1)) * 100),
    }
  }, [units])

  const pendingProposalsCount = proposals.filter((p) => p.status === 'pending').length
  const approvedProposalsCount = proposals.filter((p) => p.status === 'approved').length
  const pendingTransfersCount = transfers.filter((t) => t.status === 'pending').length

  // Core action: Approve an Agent Proposal (one-click flow)
  const handleApproveProposal = (proposalId: string) => {
    const target = proposals.find((p) => p.id === proposalId)
    if (!target || target.status !== 'pending') return

    setProposals((prev) =>
      prev.map((p) =>
        p.id === proposalId ? { ...p, status: 'approved', approvedAt: 'Just now' } : p
      )
    )
    setAgentActionsTotal((n) => n + 1)
    setAgents((prev) =>
      prev.map((a) => {
        if (target.agentName.toLowerCase().includes(a.name.toLowerCase())) {
          return { ...a, actionsToday: a.actionsToday + 1 }
        }
        return a
      })
    )

    if (proposalId === 'prop-1') {
      setUnits((prev) =>
        prev.map((u) => {
          if (u.id !== 'medsurg-5w' && u.id !== 'medsurg-6w') return u
          return {
            ...u,
            beds: u.beds.map((b) =>
              b.status === 'held'
                ? {
                    ...b,
                    status: 'occupied' as BedStatus,
                    patientName: 'ED Placement (New)',
                    diagnosis: 'Admitted via Tern Agent',
                    heldFor: undefined,
                    nurseAssigned: 'R. Chen, RN',
                  }
                : b
            ),
          }
        })
      )
      setBoarders((prev) =>
        prev.map((b) => (b.status === 'bed-held' ? { ...b, status: 'placed' } : b))
      )
      setEdBoardersCount((n) => Math.max(0, n - 6))
    } else if (proposalId === 'prop-2') {
      setDischarges((prev) =>
        prev.map((d) => (d.unitId === 'medsurg-6w' ? { ...d, status: 'discharged' } : d))
      )
      setDischargedCount((n) => n + 5)
      setUnits((prev) =>
        prev.map((u) => {
          if (u.id !== 'medsurg-6w') return u
          let freed = 0
          return {
            ...u,
            beds: u.beds.map((b) => {
              if (b.status === 'occupied' && freed < 5) {
                freed++
                return {
                  ...b,
                  status: 'clean' as BedStatus,
                  patientName: undefined,
                  diagnosis: undefined,
                }
              }
              return b
            }),
          }
        })
      )
    } else if (proposalId === 'prop-3') {
      setTransfers((prev) =>
        prev.map((tr) => (tr.id === 'tr-1' ? { ...tr, status: 'accepted' } : tr))
      )
    } else if (proposalId === 'prop-4') {
      setStaffing((prev) =>
        prev.map((s) =>
          s.unitId === 'medsurg-5w'
            ? {
                ...s,
                activeRNs: s.activeRNs + 2,
                floatAssigned: s.floatAssigned + 2,
                alert: undefined,
              }
            : s
        )
      )
      setFloatPool((n) => Math.max(0, n - 2))
    } else if (proposalId === 'prop-5') {
      setUnits((prev) =>
        prev.map((u) =>
          u.id === 'telemetry-4e'
            ? {
                ...u,
                beds: u.beds.map((b) =>
                  b.status === 'cleaning'
                    ? { ...b, status: 'clean' as BedStatus, cleaningEtaMin: undefined }
                    : b
                ),
              }
            : u
        )
      )
    } else {
      if (target.impact.dischargedDelta) {
        setDischargedCount((n) => n + (target.impact.dischargedDelta ?? 0))
      }
      if (target.impact.boardersDelta) {
        setEdBoardersCount((n) => Math.max(0, n + (target.impact.boardersDelta ?? 0)))
      }
    }

    if (reviewProposal?.id === proposalId) {
      setReviewProposal(null)
    }
    showToast(`Approved: ${target.title}`)
  }

  const handleDismissProposal = (proposalId: string) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status: 'dismissed' } : p))
    )
    if (reviewProposal?.id === proposalId) setReviewProposal(null)
    showToast('Proposal dismissed')
  }

  const handleUpdateBedStatus = (bedId: string, nextStatus: BedStatus) => {
    setUnits((prev) =>
      prev.map((u) => ({
        ...u,
        beds: u.beds.map((b) =>
          b.id === bedId
            ? {
                ...b,
                status: nextStatus,
                patientName:
                  nextStatus === 'occupied' ? b.patientName ?? 'Assigned Patient' : undefined,
                heldFor: nextStatus === 'held' ? 'Manual charge nurse hold' : undefined,
                cleaningEtaMin: nextStatus === 'cleaning' ? 30 : undefined,
                blockedReason: nextStatus === 'blocked' ? 'Manual block' : undefined,
              }
            : b
        ),
      }))
    )
    setSelectedBed((prev) => (prev && prev.id === bedId ? { ...prev, status: nextStatus } : prev))
    showToast(`Updated bed status to ${BED_STATUS_META[nextStatus].label}`)
  }

  const handlePlaceBoarder = (boarderId: string) => {
    const target = boarders.find((b) => b.id === boarderId)
    if (!target || target.status === 'placed') return
    setBoarders((prev) =>
      prev.map((b) =>
        b.id === boarderId
          ? { ...b, status: 'placed', assignedBedCode: b.assignedBedCode ?? '5W-41' }
          : b
      )
    )
    setEdBoardersCount((n) => Math.max(0, n - 1))
    showToast(`Placed ${target.patientName} on ${target.targetUnitName}`)
  }

  const handleCompleteDischarge = (dischargeId: string) => {
    const target = discharges.find((d) => d.id === dischargeId)
    if (!target || target.status === 'discharged') return
    setDischarges((prev) =>
      prev.map((d) => (d.id === dischargeId ? { ...d, status: 'discharged' } : d))
    )
    setDischargedCount((n) => n + 1)
    showToast(`Discharged ${target.patientName} · EVS dispatched to ${target.bedCode}`)
  }

  const handleFastTrackAllReady = () => {
    const ready = discharges.filter((d) => d.status === 'ready')
    if (ready.length === 0) return
    setDischarges((prev) =>
      prev.map((d) => (d.status === 'ready' ? { ...d, status: 'discharged' } : d))
    )
    setDischargedCount((n) => n + ready.length)
    showToast(`Fast-tracked ${ready.length} ready discharges`)
  }

  const handleUpdateTransfer = (id: string, status: 'accepted' | 'deferred') => {
    setTransfers((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
    showToast(status === 'accepted' ? 'Transfer accepted & bed reserved' : 'Transfer deferred')
  }

  const handleAssignFloatRN = (unitId: string) => {
    if (floatPool <= 0) return
    setFloatPool((n) => n - 1)
    setStaffing((prev) =>
      prev.map((s) =>
        s.unitId === unitId
          ? {
              ...s,
              activeRNs: s.activeRNs + 1,
              floatAssigned: s.floatAssigned + 1,
              alert: s.activeRNs + 1 >= s.neededRNs ? undefined : s.alert,
            }
          : s
      )
    )
    showToast('Assigned +1 Float RN')
  }

  const handleToggleAgentStatus = (agentId: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? { ...a, status: a.status === 'active' ? 'paused' : 'active' }
          : a
      )
    )
  }

  const searchResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return { beds: [] as Bed[], proposals: proposals.slice(0, 3) }
    const matchingBeds = units
      .flatMap((u) => u.beds)
      .filter(
        (b) =>
          b.code.toLowerCase().includes(q) ||
          b.unitName.toLowerCase().includes(q) ||
          (b.patientName?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 6)
    const matchingProposals = proposals
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.agentName.toLowerCase().includes(q)
      )
      .slice(0, 4)
    return { beds: matchingBeds, proposals: matchingProposals }
  }, [searchQuery, units, proposals])

  return (
    <div className="min-h-screen flex bg-[var(--color-canvas)] text-[var(--color-text)]">
      {/* Animated Workstation Lock Screen */}
      <AnimatePresence>
        {locked && (
          <LockScreen
            currentUser={currentUser}
            onSelectUser={setCurrentUser}
            onUnlock={() => setLocked(false)}
          />
        )}
      </AnimatePresence>

      {/* Collapsible Left Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        facility={facility}
        onSelectFacility={(f) => {
          setFacility(f)
          showToast(`Switched campus to ${f.name}`)
        }}
        currentUser={currentUser}
        pendingAgentCount={pendingProposalsCount}
        edBoardersCount={edBoardersCount}
        pendingTransfersCount={pendingTransfersCount}
        theme={theme}
        onSetTheme={setTheme}
        onLockStation={() => setLocked(true)}
      />

      {/* Right Workspace Column (Slim Top Utility Header + Animated Main Stage + Footer) */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <TopNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          facility={facility}
          notifications={notifications}
          onMarkNotificationRead={(id) =>
            setNotifications((prev) =>
              prev.map((n) => (n.id === id ? { ...n, read: true } : n))
            )
          }
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          onLockStation={() => setLocked(true)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <AnimatePresence mode="wait">
            {!locked && (
              <motion.div
                key={`${activeTab}-live`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeTab === 'command' && (
                  <PageReveal>
                    {/* Command Center Header */}
                    <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.0347em] leading-[36px] text-[var(--color-ink)]">
                          Command center
                        </h1>
                        <p className="text-[13.5px] text-[var(--color-muted)] mt-1">
                          Fri, Nov 20 · 2:40 PM · Live from {facility.ehrSource}, updated 1 min ago
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[var(--color-rule)] bg-[var(--color-panel)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--color-ink)]">
                        <span className="w-2 h-2 rounded-full bg-[#03c1ba] animate-pulse" />
                        All systems live
                      </div>
                    </SectionReveal>

                    {/* 5 KPI Summary Cards */}
                    <SectionReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                      <MetricSparkCard
                        index={0}
                        label="Occupancy"
                        value={`${bedTotals.occupancyPct}%`}
                        sublabel={`${bedTotals.occupied} of ${bedTotals.total} beds`}
                        accentColor="#0075de"
                        bars={[78, 82, 85, 84, 88, 89, 91, bedTotals.occupancyPct]}
                        onClick={() => setActiveTab('bed-board')}
                      />
                      <MetricSparkCard
                        index={1}
                        label="ED boarders"
                        value={edBoardersCount}
                        sublabel="Avg wait 4h 12m"
                        accentColor="#f64932"
                        bars={[14, 16, 19, 21, 24, 25, 24, edBoardersCount]}
                        onClick={() => setActiveTab('ed-flow')}
                      />
                      <MetricSparkCard
                        index={2}
                        label="Discharged"
                        value={dischargedCount}
                        sublabel="of 64 expected"
                        accentColor="#03c1ba"
                        bars={[6, 10, 14, 17, 20, 23, 25, dischargedCount]}
                        onClick={() => setActiveTab('discharges')}
                      />
                      <MetricSparkCard
                        index={3}
                        label="Beds ready"
                        value={bedTotals.ready}
                        sublabel={`${bedTotals.cleaning} in cleaning`}
                        accentColor="#ffb110"
                        bars={[11, 14, 12, 16, 15, 19, 17, bedTotals.ready]}
                        onClick={() => setActiveTab('bed-board')}
                      />
                      <MetricSparkCard
                        index={4}
                        label="Agent actions"
                        value={agentActionsTotal}
                        sublabel={`${pendingProposalsCount} need your call`}
                        accentColor="#a361ff"
                        bars={[52, 68, 84, 96, 112, 128, 139, agentActionsTotal]}
                        highlight={pendingProposalsCount > 0}
                        onClick={() => setActiveTab('agents')}
                      />
                    </SectionReveal>

                    {/* Primary 2-Column Workspace */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                      <div className="xl:col-span-8 flex flex-col gap-5">
                        <SectionReveal>
                          <LiveBedBoard
                            units={units}
                            onSelectBed={setSelectedBed}
                            onSelectUnit={(id) => {
                              setUnitFilter(id)
                              setActiveTab('bed-board')
                            }}
                          />
                        </SectionReveal>
                        <SectionReveal>
                          <EdBoardersForecast
                            pendingCount={pendingProposalsCount}
                            approvedCount={approvedProposalsCount}
                            currentBoarders={edBoardersCount}
                          />
                        </SectionReveal>
                      </div>

                      <div className="xl:col-span-4 flex flex-col gap-5">
                        <SectionReveal>
                          <AgentApprovalQueue
                            proposals={proposals}
                            onApprove={handleApproveProposal}
                            onReview={setReviewProposal}
                            onOpenInbox={() => setActiveTab('agents')}
                          />
                        </SectionReveal>
                        <SectionReveal>
                          <AskTernWidget
                            units={units}
                            proposals={proposals}
                            boarders={boarders}
                          />
                        </SectionReveal>
                        <SectionReveal>
                          <AgentsLiveCard
                            agents={agents}
                            onSelectAgent={() => setActiveTab('agents')}
                          />
                        </SectionReveal>
                      </div>
                    </div>
                  </PageReveal>
                )}

              {activeTab === 'bed-board' && (
                <BedBoardView
                  units={units}
                  selectedUnitFilter={unitFilter}
                  onSelectUnitFilter={setUnitFilter}
                  onSelectBed={setSelectedBed}
                  onUpdateBedStatus={handleUpdateBedStatus}
                />
              )}

              {activeTab === 'ed-flow' && (
                <EdFlowView
                  boarders={boarders}
                  pendingAgentCount={pendingProposalsCount}
                  approvedAgentCount={approvedProposalsCount}
                  onPlaceBoarder={handlePlaceBoarder}
                />
              )}

              {activeTab === 'discharges' && (
                <DischargesView
                  discharges={discharges}
                  onCompleteDischarge={handleCompleteDischarge}
                  onFastTrackAllReady={handleFastTrackAllReady}
                />
              )}

              {activeTab === 'transfers' && (
                <TransfersView
                  transfers={transfers}
                  onUpdateTransfer={handleUpdateTransfer}
                />
              )}

              {activeTab === 'staffing' && (
                <StaffingView
                  staffing={staffing}
                  floatPoolAvailable={floatPool}
                  onAssignFloatRN={handleAssignFloatRN}
                />
              )}

              {activeTab === 'agents' && (
                <AgentsView
                  proposals={proposals}
                  agents={agents}
                  onApproveProposal={handleApproveProposal}
                  onDismissProposal={handleDismissProposal}
                  onReviewProposal={setReviewProposal}
                  onToggleAgentStatus={handleToggleAgentStatus}
                />
              )}

              {activeTab === 'reports' && (
                <ReportsView
                  units={units}
                  approvedActionsCount={approvedProposalsCount}
                  facilityName={facility.name}
                />
              )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer per Notion design guide */}
        <footer className="border-t border-[var(--color-rule)] bg-[var(--color-warm)]/60 py-5 px-4 sm:px-8">
          <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
            <p className="font-serif-editorial text-[13.5px] text-[var(--color-muted)]">
              Software that keeps the floor calm, so charge nurses stay with patients.
            </p>
            <div className="text-[12px] text-[var(--color-muted)] flex items-center gap-3">
              <span>{facility.name}</span>
              <span>·</span>
              <span>Epic ADT HL7 v2.5 live</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Animated Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-ink)] text-[var(--color-canvas)] px-4 py-2.5 text-[13.5px] font-medium shadow-xl"
          >
            <CheckCircle2 className="w-4 h-4 text-[#03c1ba]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal 1: Review Agent Proposal */}
      <Dialog
        open={Boolean(reviewProposal)}
        onClose={() => setReviewProposal(null)}
        title={reviewProposal?.title}
        subtitle={
          reviewProposal
            ? `${reviewProposal.agentName} · ${reviewProposal.timestamp}`
            : undefined
        }
      >
        {reviewProposal && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Badge tone={reviewProposal.badgeTone}>{reviewProposal.badgeText}</Badge>
              <Badge tone="neutral">
                Est. {reviewProposal.impact.boarderHoursSaved ?? 12} boarder hrs saved
              </Badge>
            </div>

            <p className="text-[14px] leading-[22px] text-[var(--color-text)]">
              {reviewProposal.summary}
            </p>

            <div className="rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5">
              <div className="text-[12px] font-semibold text-[var(--color-ink)] mb-2">
                Clinical & operational checks passed
              </div>
              <ul className="space-y-2 text-[13px] text-[var(--color-text)]">
                {reviewProposal.rationale.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0075de] mt-1.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {reviewProposal.status === 'pending' && (
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => handleDismissProposal(reviewProposal.id)}
                >
                  Dismiss
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleApproveProposal(reviewProposal.id)}
                >
                  Approve plan
                </Button>
              </div>
            )}
          </div>
        )}
      </Dialog>

      {/* Modal 2: Bed Inspector */}
      <Dialog
        open={Boolean(selectedBed)}
        onClose={() => setSelectedBed(null)}
        title={selectedBed ? `Bed ${selectedBed.code}` : undefined}
        subtitle={selectedBed ? `${selectedBed.unitName} · Live Epic ADT status` : undefined}
      >
        {selectedBed && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-3.5">
              <div>
                <div className="text-[12px] text-[var(--color-muted)]">Current status</div>
                <div className="text-[15px] font-bold text-[var(--color-ink)] mt-0.5">
                  {BED_STATUS_META[selectedBed.status].label}
                </div>
              </div>
              <span
                className={cn(
                  'w-4 h-4 rounded-[4px]',
                  BED_STATUS_META[selectedBed.status].dotClass
                )}
              />
            </div>

            {selectedBed.patientName && (
              <div className="grid grid-cols-2 gap-3 text-[13.5px]">
                <div className="rounded-[8px] border border-[var(--color-rule)] p-3">
                  <div className="text-[11.5px] text-[var(--color-muted)]">Patient</div>
                  <div className="font-semibold text-[var(--color-ink)] mt-0.5">
                    {selectedBed.patientName}
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--color-rule)] p-3">
                  <div className="text-[11.5px] text-[var(--color-muted)]">Primary RN</div>
                  <div className="font-semibold text-[var(--color-ink)] mt-0.5">
                    {selectedBed.nurseAssigned ?? 'Unassigned'}
                  </div>
                </div>
                <div className="col-span-2 rounded-[8px] border border-[var(--color-rule)] p-3">
                  <div className="text-[11.5px] text-[var(--color-muted)]">Working diagnosis</div>
                  <div className="font-medium text-[var(--color-text)] mt-0.5">
                    {selectedBed.diagnosis}
                  </div>
                </div>
              </div>
            )}

            {selectedBed.heldFor && (
              <div className="rounded-[8px] bg-[var(--color-lavender)]/60 p-3 text-[13px] text-[#5b21b6] dark:text-[#d8b4fe]">
                <strong>Agent Hold:</strong> {selectedBed.heldFor}
              </div>
            )}

            <div>
              <div className="text-[12px] font-medium text-[var(--color-muted)] mb-2">
                Update bed status
              </div>
              <div className="flex flex-wrap gap-2">
                {(['clean', 'cleaning', 'held', 'occupied', 'blocked'] as BedStatus[]).map(
                  (st) => (
                    <Button
                      key={st}
                      size="sm"
                      variant={selectedBed.status === st ? 'primary' : 'outline'}
                      onClick={() => handleUpdateBedStatus(selectedBed.id, st)}
                    >
                      {BED_STATUS_META[st].label}
                    </Button>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </Dialog>

      {/* Modal 3: Global Search (Cmd+K) */}
      <Dialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search Tern"
        subtitle="Jump to any bed, unit, or pending agent plan"
      >
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type a bed code (e.g. 5W-48, ICU-33), unit, or patient..."
              className="w-full h-[40px] pl-9 pr-3 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] text-[14px] text-[var(--color-text)] focus:outline-none focus:border-[#0075de]"
            />
          </div>

          {searchResults.beds.length > 0 && (
            <div>
              <div className="text-[12px] font-medium text-[var(--color-muted)] mb-1.5">
                Matching beds
              </div>
              <div className="flex flex-col gap-1">
                {searchResults.beds.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false)
                      setSelectedBed(b)
                    }}
                    className="flex items-center justify-between px-3 py-2 rounded-[8px] hover:bg-[var(--color-panel)] text-left cursor-pointer"
                  >
                    <span className="text-[13.5px] font-medium text-[var(--color-ink)]">
                      <span className="font-mono-tech mr-2">{b.code}</span>
                      {b.unitName}
                      {b.patientName ? ` · ${b.patientName}` : ''}
                    </span>
                    <Badge tone="neutral">{BED_STATUS_META[b.status].label}</Badge>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-[12px] font-medium text-[var(--color-muted)] mb-1.5">
              Agent plans
            </div>
            <div className="flex flex-col gap-1">
              {searchResults.proposals.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false)
                    setReviewProposal(p)
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-[8px] hover:bg-[var(--color-panel)] text-left cursor-pointer"
                >
                  <span className="text-[13.5px] font-medium text-[var(--color-ink)]">
                    {p.title}
                  </span>
                  <Badge tone={p.badgeTone}>{p.badgeText}</Badge>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Dialog>

      {/* Modal 4: Workstation Settings */}
      <Dialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Workstation settings"
        subtitle={`${currentUser.name} · ${facility.name}`}
      >
        <div className="flex flex-col gap-4 text-[14px]">
          <div className="flex items-center justify-between py-2 border-b border-[var(--color-rule)]">
            <div>
              <div className="font-semibold text-[var(--color-ink)]">Appearance</div>
              <div className="text-[12.5px] text-[var(--color-muted)]">
                Switch between Notion paper light mode and night-shift dark mode
              </div>
            </div>
            <div className="inline-flex rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] p-0.5">
              {(['light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className={cn(
                    'px-3 py-1 rounded-[6px] text-[12.5px] font-medium capitalize cursor-pointer',
                    theme === t
                      ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-muted)]'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[var(--color-rule)]">
            <div>
              <div className="font-semibold text-[var(--color-ink)]">HIPAA auto-lock</div>
              <div className="text-[12.5px] text-[var(--color-muted)]">
                Hide patient details after inactivity
              </div>
            </div>
            <select
              value={autoLockMinutes}
              onChange={(e) => setAutoLockMinutes(Number(e.target.value))}
              className="h-[34px] rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] px-2.5 text-[13px]"
            >
              <option value={5}>5 minutes</option>
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <div className="font-semibold text-[var(--color-ink)]">Urgent transfer chime</div>
              <div className="text-[12.5px] text-[var(--color-muted)]">
                Play a subtle alert for STAT ICU transfers
              </div>
            </div>
            <Button
              size="sm"
              variant={soundAlerts ? 'primary' : 'outline'}
              onClick={() => setSoundAlerts((v) => !v)}
            >
              {soundAlerts ? 'Enabled' : 'Muted'}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default App
