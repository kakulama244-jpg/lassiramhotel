"use client"

import { Heart, Star, Plus, Minus, Flame, Sparkles, Crown, BadgePercent } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-store"
import type { MenuItem } from "@/lib/types"
import { cn } from "@/lib/utils"

const BADGES = [
  { key: "bestSeller", label: "Best Seller", className: "bg-brand-red text-white", icon: Crown },
  { key: "todaysSpecial", label: "Today's Special", className: "bg-brand-orange text-white", icon: Flame },
  { key: "newArrival", label: "New Arrival", className: "bg-brand-gold text-foreground", icon: Sparkles },
] as const

export function MenuCard({ item }: { item: MenuItem }) {
  const items = useCart((s) => s.items)
  const addItem = useCart((s) => s.addItem)
  const increaseQty = useCart((s) => s.increaseQty)
  const decreaseQty = useCart((s) => s.decreaseQty)
  const wishlist = useCart((s) => s.wishlist)
  const toggleWishlist = useCart((s) => s.toggleWishlist)

  const inCart = items.find((i) => i.id === item.id)
  const isFav = wishlist.includes(item.id)

  const effectivePrice = item.discount
    ? Math.round(item.price * (1 - item.discount / 100))
    : item.price

  return (
    <div className="group glass rounded-3xl overflow-hidden shadow-soft hover:shadow-warm transition-all duration-300 flex flex-col hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {BADGES.filter((b) => item[b.key as keyof typeof item]).map((b) => (
            <span
              key={b.label}
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-md",
                b.className
              )}
            >
              <b.icon className="size-3" />
              {b.label}
            </span>
          ))}
          {item.discount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-600 text-white shadow-md">
              <BadgePercent className="size-3" />
              {item.discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          aria-label={isFav ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(item.id)}
          className="absolute top-3 right-3 grid place-items-center size-9 rounded-full glass shadow-soft transition-all hover:scale-110"
        >
          <Heart
            className={cn(
              "size-4 transition-colors",
              isFav ? "fill-brand-red text-brand-red" : "text-foreground/70"
            )}
          />
        </button>

        {/* Rating */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full glass text-xs font-semibold">
          <Star className="size-3 fill-brand-gold text-brand-gold" />
          {item.rating.toFixed(1)}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-lg leading-tight">{item.name}</h3>
          <span
            className={cn(
              "mt-1 size-3.5 rounded-full border-2 border-white shadow shrink-0",
              item.veg ? "bg-green-600" : "bg-red-600"
            )}
            aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
            title={item.veg ? "Veg" : "Non-veg"}
          />
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-xl text-primary">
              ₹{effectivePrice}
            </span>
            {item.discount > 0 && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{item.price}
              </span>
            )}
          </div>

          {inCart ? (
            <div className="inline-flex items-center gap-1 bg-warm-gradient text-white rounded-full p-1 shadow-warm">
              <button
                aria-label="Decrease quantity"
                onClick={() => decreaseQty(item.id)}
                className="grid place-items-center size-8 rounded-full hover:bg-white/20 transition-colors"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-6 text-center font-bold tabular-nums">
                {inCart.quantity}
              </span>
              <button
                aria-label="Increase quantity"
                onClick={() => increaseQty(item.id)}
                className="grid place-items-center size-8 rounded-full hover:bg-white/20 transition-colors"
              >
                <Plus className="size-4" />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() =>
                addItem({
                  id: item.id,
                  name: item.name,
                  price: effectivePrice,
                  image: item.image,
                })
              }
              className="rounded-full bg-warm-gradient text-white shadow-warm hover:opacity-90 gap-1.5"
            >
              <Plus className="size-4" /> Add
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
