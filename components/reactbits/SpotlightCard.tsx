"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type SpotlightCardProps = {
  children: React.ReactNode
  className?: string
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(132, 204, 22, 0.20)",
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = React.useState({ x: 0, y: 0 })

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    function onMove(e: PointerEvent) {
      const r = el!.getBoundingClientRect()
      setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
    }

    el.addEventListener("pointermove", onMove)
    return () => el.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-3xl",
        "border border-border/70 bg-background/60",
        "transition-shadow hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
