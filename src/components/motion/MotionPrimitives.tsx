import * as React from 'react'
import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const pageContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.16, ease: 'easeIn' },
  },
}

export const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: EASE_OUT_EXPO,
    },
  },
}

interface MotionBlockProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function PageReveal({ children, className }: MotionBlockProps) {
  return (
    <motion.div
      variants={pageContainerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={cn('flex flex-col gap-5', className)}
    >
      {children}
    </motion.div>
  )
}

export function SectionReveal({ children, className, delay }: MotionBlockProps) {
  return (
    <motion.div
      variants={sectionItemVariants}
      transition={
        delay !== undefined
          ? { duration: 0.42, delay, ease: EASE_OUT_EXPO }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}
