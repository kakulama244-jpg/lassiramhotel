"use client"

import * as React from "react"
import { Cake } from "lucide-react"

export function LoadingScreen() {
  const [done, setDone] = React.useState(false)

  React.useEffect(() => {
    const t = setTimeout(() => setDone(true), 900)
    return () => clearTimeout(t)
  }, [])

  if (done) return null

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500"
      style={{ opacity: done ? 0 : 1 }}
      aria-hidden
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-warm-gradient blur-xl opacity-50 animate-pulse" />
          <div className="relative grid place-items-center size-20 rounded-3xl bg-warm-gradient text-white shadow-warm animate-float">
            <Cake className="size-9" />
          </div>
        </div>
        <div className="font-display text-xl text-gradient-warm font-bold tracking-wide">
          Laziz Sweets &amp; Snacks
        </div>
        <div className="w-44 h-1.5 rounded-full bg-accent overflow-hidden">
          <div className="h-full w-1/2 bg-warm-gradient animate-shimmer rounded-full" />
        </div>
      </div>
    </div>
  )
}
