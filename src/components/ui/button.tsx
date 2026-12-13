import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Notion-styled shadcn/ui Button
 * Compact 8px corners, 36px-38px height, Action blue (#0075de) & Pale action blue (#e6f3fe)
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] font-medium notion-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0075de] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-[#0075de] text-white border border-transparent hover:bg-[#005bab] active:bg-[#004a8c]',
        secondary:
          'bg-[var(--color-secondary)] text-[var(--color-link-dark)] border border-transparent hover:bg-[#d5ebfd] dark:hover:bg-[#0075de]/25',
        outline:
          'bg-[var(--color-canvas)] text-[var(--color-text)] border border-[var(--color-rule)] hover:bg-[var(--color-panel)]',
        ghost:
          'bg-transparent text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/8',
        ink:
          'bg-[var(--color-ink)] text-[var(--color-canvas)] border border-transparent hover:opacity-85',
        destructive:
          'bg-[#f64932] text-white border border-transparent hover:bg-[#e32d14]',
      },
      size: {
        default: 'h-[38px] px-[15px] py-[6px] text-[15px] leading-[1.4]',
        sm: 'h-[32px] px-[12px] py-[4px] text-[13px] leading-[18px]',
        xs: 'h-[28px] px-[10px] py-[3px] text-[12px] leading-[16px]',
        icon: 'h-[34px] w-[34px] p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
)
Button.displayName = 'Button'
