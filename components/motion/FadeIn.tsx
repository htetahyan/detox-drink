"use client"

import { motion, type MotionProps } from "framer-motion"
import * as React from "react"

type FadeInProps = {
  children: React.ReactNode
  className?: string
  delay?: number
} & MotionProps

export function FadeIn({ children, className, delay = 0, ...props }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
