import * as React from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-canvas)] shadow-[var(--shadow-paper)]',
        className
      )}
      {...props}
    />
  )
}

export function PanelBacking({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-panel)]',
        className
      )}
      {...props}
    />
  )
}
