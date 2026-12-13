import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Lock, Menu, Search, Settings } from 'lucide-react'
import {
  type Facility,
  type NavTab,
  type NotificationItem,
} from '@/data/hospitalData'
import { cn } from '@/lib/utils'

interface TopNavProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  facility: Facility
  notifications: NotificationItem[]
  onMarkNotificationRead: (id: string) => void
  onOpenSearch: () => void
  onOpenSettings: () => void
  onLockStation: () => void
  onOpenMobileSidebar: () => void
}

const TAB_TITLES: Record<NavTab, string> = {
  command: 'Command center',
  'bed-board': 'Bed board',
  'ed-flow': 'ED flow',
  discharges: 'Discharges',
  transfers: 'Transfers',
  staffing: 'Staffing',
  agents: 'Agent inbox',
  reports: 'Shift reports',
}

/**
 * Slim Utility Header — pairs with the Left Sidebar
 */
export function TopNav({
  activeTab,
  onSelectTab,
  facility,
  notifications,
  onMarkNotificationRead,
  onOpenSearch,
  onOpenSettings,
  onLockStation,
  onOpenMobileSidebar,
}: TopNavProps) {
  const [notifOpen, setNotifOpen] = React.useState(false)
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-30 h-[60px] bg-[var(--color-canvas)]/90 backdrop-blur-md border-b border-[var(--color-rule)] px-4 sm:px-6 lg:px-8">
      <div className="h-full flex items-center justify-between gap-3">
        {/* Left: Mobile drawer trigger + Breadcrumb / Live status */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="lg:hidden w-8 h-8 rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-panel)] hover:bg-[var(--color-warm)] flex items-center justify-center text-[var(--color-ink)] cursor-pointer shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-[13.5px] min-w-0">
            <span className="text-[var(--color-muted)] hidden sm:inline truncate">
              {facility.name}
            </span>
            <span className="text-[var(--color-rule)] hidden sm:inline">/</span>
            <span className="font-semibold text-[var(--color-ink)] truncate">
              {TAB_TITLES[activeTab]}
            </span>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule)] bg-[var(--color-panel)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--color-muted)] ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#03c1ba] animate-pulse" />
            Live · {facility.ehrSource}
          </span>
        </div>

        {/* Right: Utilities */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="h-[34px] px-2.5 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-panel)] hover:bg-[var(--color-warm)] text-[var(--color-muted)] hover:text-[var(--color-ink)] flex items-center gap-2 text-[13px] cursor-pointer transition-colors"
            aria-label="Search beds and patients"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline font-mono-tech text-[11px] px-1 rounded bg-[var(--color-canvas)] border border-[var(--color-rule)]">
              ⌘K
            </kbd>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative w-[34px] h-[34px] rounded-[8px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#f64932] text-white text-[10px] font-bold flex items-center justify-center"
                >
                  {unreadCount}
                </motion.span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-1.5 w-[310px] rounded-[10px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-xl p-2 z-50"
                >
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
                          {!n.read && (
                            <span className="w-2 h-2 rounded-full bg-[#0075de] shrink-0" />
                          )}
                        </div>
                        <p className="text-[12px] text-[var(--color-muted)] mt-0.5 leading-[16px]">
                          {n.detail}
                        </p>
                        <div className="text-[11px] text-[var(--color-muted)] mt-1">{n.time}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-[34px] h-[34px] rounded-[8px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer transition-colors"
            aria-label="Workstation settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Quick Lock button on mobile */}
          <button
            type="button"
            onClick={onLockStation}
            className="lg:hidden w-[34px] h-[34px] rounded-[8px] hover:bg-black/5 dark:hover:bg-white/8 flex items-center justify-center text-[var(--color-text)] cursor-pointer transition-colors"
            aria-label="Lock workstation"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
