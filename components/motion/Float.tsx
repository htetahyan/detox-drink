"use client"

import { motion } from "framer-motion"
import * as React from "react"

type FloatProps = {
  children: React.ReactNode
  className?: string
  duration?: number
  offset?: number
}

export function Float({
  children,
  className,
  duration = 6,
  offset = 10,
}: FloatProps) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -offset, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  )
}
