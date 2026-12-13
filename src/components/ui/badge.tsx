import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-medium leading-[16px] whitespace-nowrap transition-colors',
  {
    variants: {
      tone: {
        neutral: 'bg-[var(--color-warm)] text-[var(--color-text)] border border-[var(--color-rule)]',
        blue: 'bg-[var(--color-secondary)] text-[var(--color-link-dark)]',
        lavender: 'bg-[var(--color-lavender)] text-[#5b21b6] dark:text-[#d8b4fe]',
        mint: 'bg-[var(--color-tile-mint)] text-[#047873] dark:text-[#5eead4]',
        yellow: 'bg-[#fff5dc] text-[#9a6700] dark:bg-[#ffb110]/20 dark:text-[#ffd166]',
        red: 'bg-[#fdebe8] text-[#c82510] dark:bg-[#f64932]/20 dark:text-[#ff8a7a]',
        peach: 'bg-[var(--color-tile-peach)] text-[#b83d07] dark:text-[#ffb088]',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />
}
