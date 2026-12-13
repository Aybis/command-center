import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  Ambulance,
  BarChart3,
  BedDouble,
  Building2,
  ChevronDown,
  DoorOpen,
  LayoutDashboard,
  Lock,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react'
import {
  FACILITIES,
  STAFF_USERS,
  type Facility,
  type NavTab,
} from '@/data/hospitalData'
import { cn } from '@/lib/utils'

interface SidebarProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
  facility: Facility
  onSelectFacility: (f: Facility) => void
  currentUser: (typeof STAFF_USERS)[number]
  pendingAgentCount: number
  edBoardersCount: number
  pendingTransfersCount: number
  theme: 'light' | 'dark'
  onSetTheme: (theme: 'light' | 'dark') => void
  onLockStation: () => void
}

const NAV_GROUPS: Array<{
  label: string
  items: Array<{
    id: NavTab
    label: string
    icon: React.ComponentType<{ className?: string }>
  }>
}> = [
  {
    label: 'Operations',
    items: [
      { id: 'command', label: 'Command', icon: LayoutDashboard },
      { id: 'bed-board', label: 'Bed board', icon: BedDouble },
      { id: 'ed-flow', label: 'ED flow', icon: Activity },
      { id: 'discharges', label: 'Discharges', icon: DoorOpen },
      { id: 'transfers', label: 'Transfers', icon: Ambulance },
    ],
  },
  {
    label: 'Workforce & AI',
    items: [
      { id: 'staffing', label: 'Staffing', icon: Users },
      { id: 'agents', label: 'Agents', icon: Sparkles },
      { id: 'reports', label: 'Reports', icon: BarChart3 },
    ],
  },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  facility,
  onSelectFacility,
  currentUser,
  pendingAgentCount,
  edBoardersCount,
  pendingTransfersCount,
  theme,
  onSetTheme,
  onLockStation,
}: SidebarProps) {
  const [facilityOpen, setFacilityOpen] = React.useState(false)

  const getBadge = (id: NavTab): { value: number; tone: string } | null => {
    if (id === 'agents' && pendingAgentCount > 0) {
      return {
        value: pendingAgentCount,
        tone: 'bg-[var(--color-lavender)] text-[#5b21b6] dark:text-[#d8b4fe]',
      }
    }
    if (id === 'ed-flow' && edBoardersCount > 0) {
      return {
        value: edBoardersCount,
        tone: 'bg-[#fdebe8] text-[#c82510] dark:bg-[#f64932]/20 dark:text-[#ff8a7a]',
      }
    }
    if (id === 'transfers' && pendingTransfersCount > 0) {
      return {
        value: pendingTransfersCount,
        tone: 'bg-[#fff5dc] text-[#9a6700] dark:bg-[#ffb110]/20 dark:text-[#ffd166]',
      }
    }
    return null
  }

  const renderSidebarContent = (isMobileDrawer = false) => {
    const isCompact = collapsed && !isMobileDrawer

    return (
      <div className="flex flex-col h-full bg-[var(--color-panel)] border-r border-[var(--color-rule)] select-none">
        {/* Top: Brand + Collapse / Close */}
        <div
          className={cn(
            'h-[60px] px-3.5 flex items-center border-b border-[var(--color-rule)] shrink-0',
            isCompact ? 'justify-center' : 'justify-between'
          )}
        >
          {!isCompact && (
            <button
              type="button"
              onClick={() => {
                onSelectTab('command')
                if (isMobileDrawer) onCloseMobile()
              }}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <motion.div
                whileHover={{ rotate: -6, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-7 h-7 rounded-[7px] bg-[var(--color-ink)] text-[var(--color-canvas)] flex items-center justify-center font-bold text-[14px] shadow-xs"
              >
                T
              </motion.div>
              <div className="text-left">
                <div className="text-[15px] font-bold tracking-[-0.025em] text-[var(--color-ink)] leading-none">
                  Tern
                </div>
                <div className="text-[11px] text-[var(--color-muted)] mt-0.5 leading-none">
                  Patient flow
                </div>
              </div>
            </button>
          )}

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="w-8 h-8 rounded-[6px] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[var(--color-muted)] cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="w-8 h-8 rounded-[6px] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
              aria-label={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
              title={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCompact ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Campus Switcher */}
        {!isCompact && (
          <div className="px-3 pt-3 pb-1 relative">
            <button
              type="button"
              onClick={() => setFacilityOpen((v) => !v)}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] hover:border-[#0075de]/40 text-left transition-colors cursor-pointer shadow-[var(--shadow-paper)]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Building2 className="w-3.5 h-3.5 text-[#0075de] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-[var(--color-ink)] truncate leading-[16px]">
                    {facility.name}
                  </div>
                  <div className="text-[11px] text-[var(--color-muted)] truncate leading-[14px]">
                    {facility.totalBeds} staffed beds
                  </div>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  'w-3.5 h-3.5 text-[var(--color-muted)] shrink-0 transition-transform duration-200',
                  facilityOpen && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {facilityOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-3 right-3 mt-1.5 rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-lg p-1.5 z-50"
                >
                  {FACILITIES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        onSelectFacility(f)
                        setFacilityOpen(false)
                      }}
                      className={cn(
                        'w-full flex items-start gap-2 px-2.5 py-2 rounded-[6px] text-left cursor-pointer transition-colors',
                        f.id === facility.id
                          ? 'bg-[var(--color-secondary)] text-[var(--color-link-dark)]'
                          : 'hover:bg-[var(--color-panel)] text-[var(--color-text)]'
                      )}
                    >
                      <Building2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-semibold truncate">{f.name}</div>
                        <div className="text-[11px] text-[var(--color-muted)] truncate">
                          {f.location}
                        </div>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Navigation Groups */}
        <nav
          className="flex-1 overflow-y-auto px-2.5 py-3 flex flex-col gap-5"
          aria-label="Sidebar navigation"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              {!isCompact && (
                <div className="px-2.5 pb-1 text-[11.5px] font-medium text-[var(--color-muted)] tracking-[0.01em]">
                  {group.label}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                const badge = getBadge(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={isCompact ? item.label : undefined}
                    onClick={() => {
                      onSelectTab(item.id)
                      if (isMobileDrawer) onCloseMobile()
                    }}
                    className={cn(
                      'relative w-full flex items-center rounded-[8px] text-[13.5px] font-medium cursor-pointer transition-colors',
                      isCompact ? 'justify-center h-[38px] px-0' : 'justify-between px-2.5 py-2',
                      isActive
                        ? 'text-[var(--color-ink)] font-semibold'
                        : 'text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={isMobileDrawer ? 'activeSidebarMobile' : 'activeSidebarDesktop'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[8px] bg-[var(--color-canvas)] border border-[var(--color-rule)] shadow-[var(--shadow-paper)]"
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={cn(
                          'w-[16px] h-[16px] shrink-0 transition-colors',
                          isActive ? 'text-[#0075de]' : 'text-[var(--color-muted)]'
                        )}
                      />
                      {!isCompact && <span className="truncate">{item.label}</span>}
                    </span>

                    {!isCompact && badge && (
                      <motion.span
                        key={badge.value}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className={cn(
                          'relative z-10 inline-flex items-center justify-center min-w-[20px] h-[18px] px-1.5 rounded-full text-[11px] font-semibold',
                          badge.tone
                        )}
                      >
                        {badge.value}
                      </motion.span>
                    )}

                    {isCompact && badge && (
                      <span className="absolute top-1.5 right-2 z-10 w-2 h-2 rounded-full bg-[#a361ff]" />
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Bottom: Theme Switcher + Nurse Profile / Lock */}
        <div className="p-3 border-t border-[var(--color-rule)] flex flex-col gap-2.5 shrink-0">
          {!isCompact ? (
            <div className="grid grid-cols-2 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-warm)] p-0.5">
              <button
                type="button"
                onClick={() => onSetTheme('light')}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-[6px] py-1.5 text-[12px] font-medium cursor-pointer transition-all',
                  theme === 'light'
                    ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-xs'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                )}
              >
                <Sun className="w-3.5 h-3.5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => onSetTheme('dark')}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-[6px] py-1.5 text-[12px] font-medium cursor-pointer transition-all',
                  theme === 'dark'
                    ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-xs'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                )}
              >
                <Moon className="w-3.5 h-3.5" />
                Dark
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onSetTheme(theme === 'light' ? 'dark' : 'light')}
              className="mx-auto w-9 h-9 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] flex items-center justify-center text-[var(--color-text)] hover:border-[#0075de]/40 cursor-pointer"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          )}

          {/* User Profile Card + Quick Lock */}
          <div
            className={cn(
              'rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-canvas)] flex items-center',
              isCompact ? 'p-1.5 justify-center' : 'p-2 justify-between gap-2'
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[var(--color-secondary)] text-[var(--color-link-dark)] border border-[#0075de]/25 text-[12px] font-bold flex items-center justify-center shrink-0">
                {currentUser.initials}
              </div>
              {!isCompact && (
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-[var(--color-ink)] truncate leading-[16px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[11px] text-[var(--color-muted)] truncate leading-[14px]">
                    Med-Surg 5W
                  </div>
                </div>
              )}
            </div>

            {!isCompact && (
              <button
                type="button"
                onClick={onLockStation}
                className="w-7 h-7 rounded-[6px] hover:bg-[var(--color-panel)] text-[var(--color-muted)] hover:text-[#0075de] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                title="Lock workstation"
                aria-label="Lock workstation"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 68 : 244 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="hidden lg:block sticky top-0 h-screen shrink-0 z-30"
      >
        {renderSidebarContent(false)}
      </motion.aside>

      {/* Mobile / Tablet Slide-Over Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="relative w-[264px] max-w-[82vw] h-full z-10 shadow-2xl"
            >
              {renderSidebarContent(true)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
