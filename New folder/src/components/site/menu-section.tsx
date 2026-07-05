"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Search, Tag, X, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MenuCard } from "./menu-card"
import { CATEGORIES } from "@/lib/types"
import type { Category, MenuItem } from "@/lib/types"
import { cn } from "@/lib/utils"

interface MenuSectionProps {
  searchQuery: string
  setSearchQuery: (q: string) => void
}

const COUPONS = [
  { code: "LAZIZ10", desc: "10% off on all orders", tone: "bg-brand-orange text-white" },
  { code: "SWEET20", desc: "20% off above ₹500", tone: "bg-brand-red text-white" },
  { code: "FLAT50", desc: "₹50 off above ₹300", tone: "bg-brand-gold text-foreground" },
  { code: "FESTIVE15", desc: "15% festive discount", tone: "bg-brand-saffron text-white" },
]

export function MenuSection({ searchQuery, setSearchQuery }: MenuSectionProps) {
  const [items, setItems] = React.useState<MenuItem[]>([])
  const [loading, setLoading] = React.useState(true)
  const [category, setCategory] = React.useState<Category | "all">("all")
  const [localSearch, setLocalSearch] = React.useState("")

  React.useEffect(() => {
    let active = true
    setLoading(true)
    const q = (searchQuery || localSearch).trim()
    const params = new URLSearchParams()
    if (category !== "all") params.set("category", category)
    if (q) params.set("search", q)
    fetch(`/api/menu?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        if (active && d.success) setItems(d.items)
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [category, searchQuery, localSearch])

  const clearSearch = () => {
    setSearchQuery("")
    setLocalSearch("")
  }

  return (
    <section id="menu" className="py-20 sm:py-28 relative bg-warm-gradient-soft">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      <div className="container mx-auto max-w-7xl px-4 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary">
            <SlidersHorizontal className="size-4" /> Our Menu
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl">
            Explore Our <span className="text-gradient-warm">Delicious</span> Treats
          </h2>
          <p className="mt-3 text-muted-foreground">
            From crispy samosas to dreamy cakes — filter, search &amp; add your
            favourites to the cart.
          </p>
        </div>

        {/* Offers strip */}
        <div className="mt-8 flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x">
          {COUPONS.map((c) => (
            <div
              key={c.code}
              className={cn(
                "snap-start shrink-0 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft min-w-[230px]",
                c.tone
              )}
            >
              <Tag className="size-5 shrink-0" />
              <div className="leading-tight">
                <div className="font-display font-bold text-base">{c.code}</div>
                <div className="text-xs opacity-90">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="mt-8 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-all",
                  category === c.id
                    ? "bg-warm-gradient text-white shadow-warm"
                    : "glass text-foreground/80 hover:bg-accent"
                )}
              >
                <span>{c.emoji}</span>
                {c.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative lg:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={localSearch || searchQuery}
              onChange={(e) => {
                setLocalSearch(e.target.value)
                setSearchQuery(e.target.value)
              }}
              placeholder="Search the menu…"
              className="pl-9 pr-9 rounded-full glass shadow-soft h-11"
            />
            {(localSearch || searchQuery) && (
              <button
                aria-label="Clear search"
                onClick={clearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center size-7 rounded-full hover:bg-accent"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-3xl overflow-hidden glass shadow-soft"
              >
                <div className="aspect-[4/3] animate-shimmer bg-accent" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-2/3 rounded animate-shimmer bg-accent" />
                  <div className="h-4 w-full rounded animate-shimmer bg-accent" />
                  <div className="h-9 w-full rounded-full animate-shimmer bg-accent" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-16 text-center">
            <div className="text-6xl mb-3">🍽️</div>
            <p className="text-lg font-display font-semibold">No items found</p>
            <p className="text-muted-foreground text-sm mt-1">
              Try a different search or category.
            </p>
            <Button variant="outline" className="mt-4 rounded-full" onClick={clearSearch}>
              Clear filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.4 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
