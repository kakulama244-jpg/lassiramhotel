"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Star, Quote, MessageSquareHeart } from "lucide-react"
import type { Testimonial } from "@/lib/types"

const AVATAR_COLORS = [
  "bg-brand-orange", "bg-brand-red", "bg-brand-gold", "bg-brand-saffron",
  "bg-orange-500", "bg-rose-500",
]

export function Testimonials() {
  const [items, setItems] = React.useState<Testimonial[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((d) => d.success && setItems(d.testimonials))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-warm-gradient-soft relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      <div className="container mx-auto max-w-7xl px-4 relative">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary">
            <MessageSquareHeart className="size-4" /> Happy Customers
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl">
            What Our <span className="text-gradient-warm">Customers</span> Say
          </h2>
          <div className="mt-4 inline-flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-brand-gold text-brand-gold" />
              ))}
            </div>
            <span className="font-semibold">4.9 / 5</span>
            <span className="text-muted-foreground text-sm">from 2,500+ reviews</span>
          </div>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-3xl p-6 shadow-soft space-y-3">
                <div className="h-4 w-1/3 rounded animate-shimmer bg-accent" />
                <div className="h-4 w-full rounded animate-shimmer bg-accent" />
                <div className="h-4 w-2/3 rounded animate-shimmer bg-accent" />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: Math.min(i * 0.08, 0.4), duration: 0.5 }}
                className="glass rounded-3xl p-6 shadow-soft hover:shadow-warm transition-shadow relative"
              >
                <Quote className="absolute top-5 right-5 size-9 text-primary/15" />
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={
                        s < t.rating
                          ? "size-4 fill-brand-gold text-brand-gold"
                          : "size-4 text-muted-foreground/30"
                      }
                    />
                  ))}
                </div>
                <p className="text-foreground/85 leading-relaxed text-sm relative z-10">
                  &ldquo;{t.message}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className={`grid place-items-center size-11 rounded-full text-white font-bold ${
                      AVATAR_COLORS[i % AVATAR_COLORS.length]
                    }`}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
