"use client"

import * as React from "react"
import { ArrowUp, MessageCircle } from "lucide-react"
import { SITE } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function FloatingButtons() {
  const [showTop, setShowTop] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const waText = encodeURIComponent(
    "Hello Laziz Sweets & Snacks! I'd like to place an order / book a celebration."
  )

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "grid place-items-center size-11 rounded-full glass shadow-soft border border-border/60 text-foreground hover:bg-warm-gradient hover:text-white hover:border-transparent transition-all",
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        )}
      >
        <ArrowUp className="size-5" />
      </button>

      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${waText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative grid place-items-center size-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-green-600/30 hover:scale-105 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
        <MessageCircle className="size-7 relative" />
      </a>
    </div>
  )
}
