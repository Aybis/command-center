import * as React from 'react'
import {
  Bell,
  Building2,
  ChevronDown,
  Lock,
  Menu,
  Search,
  Settings,
  X,
} from 'lucide-react'
import {
  FACILITIES,
  STAFF_USERS,
  type Facility,
  type NavTab,
  type NotificationItem,
} from '@/data/hospitalData'
import { cn } from '@/lib/utils'

interface TopNavProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  pendingAgentCount: number
  facility: Facility
  onSelectFacility: (f: Facility) => void
  currentUser: (typeof STAFF_USERS)[number]
  notifications: NotificationItem[]
  onMarkNotificationRead: (id: string) => void
  onOpenSearch: () => void
  onOpenSettings: () => void
  onLockStation: () => void
}

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'command', label: 'Command' },
  { id: 'bed-board', label: 'Bed board' },
  { id: 'ed-flow', label: 'ED flow' },
  { id: 'discharges', label: 'Discharges' },
  { id: 'transfers', label: 'Transfers' },
  { id: 'staffing', label: 'Staffing' },
  { id: 'agents', label: 'Agents' },
  { id: 'reports', label: 'Reports' },
]

export function TopNav({
  activeTab,
  onSelectTab,
  pendingAgentCount,
  facility,
  onSelectFacility,
  currentUser,
  notifications,
  onMarkNotificationRead,
  onOpenSearch,
  onOpenSettings,
  onLockStation,
}: TopNavProps) {
  const [facilityOpen, setFacilityOpen] = React.useState(false)
  const [notifOpen, setNotifOpen] = React.useState(false)
  const [userOpen, setUserOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-40 h-[64px] bg-[var(--color-canvas)]/95 backdrop-blur-sm border-b border-[var(--color-rule)] px-4 lg:px-6">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between gap-3">
        {/* Left: Brand & Facility Switcher */}
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <button
            type="button"
            onClick={() => onSelectTab('command')}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-[7px] bg-[var(--color-ink)] text-[var(--color-canvas)] flex items-center justify-center font-bold text-[14px]">
              T
            </div>
            <span className="text-[15px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              Tern
            </span>
          </button>

          <span className="text-[var(--color-rule)] hidden sm:inline shrink-0">/</span>

          {/* Facility Dropdown */}
          <div className="relative min-w-0">
            <button
              type="button"
              onClick={() => {
                setFacilityOpen((v) => !v)
                setNotifOpen(false)
                setUserOpen(false)
              }}
              className="flex items-center gap-1 rounded-[4px] px-1.5 sm:px-2 py-1 text-[13px] sm:text-[13.5px] font-medium text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/8 cursor-pointer max-w-[108px] sm:max-w-[200px]"
            >
              <span className="truncate">{facility.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--color-muted)] shrink-0" />
            </button>

            {facilityOpen && (
              <div className="absolute left-0 mt-1.5 w-[240px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-lg p-1.5 z-50">
                <div className="px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--color-muted)]">
                  Switch hospital campus
                </div>
                {FACILITIES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      onSelectFacility(f)
                      setFacilityOpen(false)
                    }}
                    className={cn(
                      'w-full flex items-start gap-2.5 px-2.5 py-2 rounded-[6px] text-left cursor-pointer',
                      f.id === facility.id
                        ? 'bg-[var(--color-secondary)] text-[var(--color-link-dark)]'
                        : 'hover:bg-[var(--color-panel)] text-[var(--color-text)]'
                    )}
                  >
                    <Building2 className="w-4 h-4 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[13px] font-semibold leading-[17px]">{f.name}</div>
                      <div className="text-[11.5px] text-[var(--color-muted)]">{f.location}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Primary Navigation Tabs (Desktop) */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={cn(
                  'rounded-[4px] px-[10px] py-[5px] text-[14px] font-medium leading-[20px] flex items-center gap-1.5 notion-transition cursor-pointer',
                  isActive
                    ? 'bg-[var(--color-warm)] text-[var(--color-ink)] font-semibold'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/8'
                )}
              >
                <span>{item.label}</span>
                {item.id === 'agents' && pendingAgentCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--color-lavender)] text-[#5b21b6] dark:text-[#d8b4fe] text-[11px] font-semibold">
                    {pendingAgentCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Right: Utilities */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="h-[34px] px-2.5 rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-panel)] hover:bg-[var(--color-warm)] text-[var(--color-muted)] hover:text-[var(--color-ink)] flex items-center gap-2 text-[13px] cursor-pointer"
            aria-label="Search beds and patients"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden md:inline font-mono-tech text-[11px] px-1 py-0.2 rounded bg-[var(--color-canvas)] border border-[var(--color-rule)]">
              ⌘K
            </kbd>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v)
                setFacilityOpen(false)
                setUserOpen(false)
              }}
              className="relative w-[34px] h-[34px] rounded-[6px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#f64932] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-1.5 w-[320px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-lg p-2 z-50">
                <div className="flex items-center justify-between px-2 py-1.5 border-b border-[var(--color-rule)] mb-1">
                  <span className="text-[13px] font-semibold text-[var(--color-ink)]">
                    Alerts & notifications
                  </span>
                  <span className="text-[11.5px] text-[var(--color-muted)]">
                    {unreadCount} unread
                  </span>
                </div>
                <div className="flex flex-col gap-1 max-h-[280px] overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        onMarkNotificationRead(n.id)
                        onSelectTab(n.tab)
                        setNotifOpen(false)
                      }}
                      className={cn(
                        'w-full text-left p-2.5 rounded-[8px] hover:bg-[var(--color-panel)] cursor-pointer transition-colors',
                        !n.read && 'bg-[var(--color-pricing-wash)]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-[var(--color-ink)]">
                          {n.title}
                        </span>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-[#0075de] shrink-0" />}
                      </div>
                      <p className="text-[12px] text-[var(--color-muted)] mt-0.5 leading-[16px]">
                        {n.detail}
                      </p>
                      <div className="text-[11px] text-[var(--color-muted)] mt-1">{n.time}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-[34px] h-[34px] rounded-[6px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer"
            aria-label="Workstation settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Avatar + Lock menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setUserOpen((v) => !v)
                setNotifOpen(false)
                setFacilityOpen(false)
              }}
              className="w-[34px] h-[34px] rounded-full bg-[var(--color-secondary)] text-[var(--color-link-dark)] border border-[#0075de]/25 text-[12px] font-bold flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-[#0075de]/30"
              aria-label="Account menu"
            >
              {currentUser.initials}
            </button>

            {userOpen && (
              <div className="absolute right-0 mt-1.5 w-[230px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-lg p-1.5 z-50">
                <div className="px-2.5 py-2 border-b border-[var(--color-rule)] mb-1">
                  <div className="text-[13.5px] font-semibold text-[var(--color-ink)]">
                    {currentUser.name}
                  </div>
                  <div className="text-[12px] text-[var(--color-muted)]">{currentUser.role}</div>
                  <div className="text-[11px] text-[var(--color-muted)] mt-0.5">
                    {currentUser.shift}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen(false)
                    onLockStation()
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-[13px] font-medium text-[var(--color-ink)] hover:bg-[var(--color-panel)] cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#0075de]" />
                  Lock workstation
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden w-[34px] h-[34px] rounded-[6px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[64px] bg-[var(--color-canvas)] border-b border-[var(--color-rule)] shadow-lg p-3 z-40">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={cn(
                    'rounded-[6px] px-3 py-2 text-[13.5px] font-medium flex items-center justify-between cursor-pointer',
                    isActive
                      ? 'bg-[var(--color-secondary)] text-[var(--color-link-dark)] font-semibold'
                      : 'bg-[var(--color-panel)] text-[var(--color-text)]'
                  )}
                >
                  <span>{item.label}</span>
                  {item.id === 'agents' && pendingAgentCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[var(--color-lavender)] text-[#5b21b6] text-[11px] font-semibold">
                      {pendingAgentCount}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
