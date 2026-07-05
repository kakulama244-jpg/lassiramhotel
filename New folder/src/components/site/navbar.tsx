"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import {
  Search,
  ShoppingBag,
  Moon,
  Sun,
  Menu as MenuIcon,
  Cake,
  Phone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-store"
import { NAV_LINKS, SITE } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function Navbar({ onSearch }: { onSearch: (q: string) => void }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  const count = useCart((s) => s.getCount())
  const setCartOpen = useCart((s) => s.setCartOpen)

  React.useEffect(() => setMounted(true), [])

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
    setSearchOpen(false)
    setMobileOpen(false)
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "glass-nav shadow-soft py-2" : "bg-transparent py-3"
      )}
    >
      <nav className="container mx-auto max-w-7xl px-4 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-2 shrink-0 group">
          <span className="relative grid place-items-center size-10 rounded-2xl bg-warm-gradient text-white shadow-warm transition-transform group-hover:scale-105">
            <Cake className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display font-bold text-lg sm:text-xl text-gradient-warm">
              Laziz
            </span>
            <span className="block text-[10px] sm:text-xs tracking-[0.2em] uppercase text-muted-foreground -mt-0.5">
              Sweets &amp; Snacks
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-3 py-2 text-sm font-medium rounded-full text-foreground/80 hover:text-primary hover:bg-accent transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search menu"
            className="rounded-full"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="size-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle dark mode"
            className="rounded-full"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {mounted && theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Open cart"
            className="relative rounded-full"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 grid place-items-center text-[11px] font-bold rounded-full bg-brand-red text-white animate-in fade-in zoom-in">
                {count}
              </span>
            )}
          </Button>

          <Button
            asChild
            className="hidden sm:inline-flex bg-warm-gradient text-white shadow-warm hover:opacity-90 rounded-full"
          >
            <a href={`tel:${SITE.phoneRaw}`}>
              <Phone className="size-4" /> Order Now
            </a>
          </Button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="lg:hidden rounded-full"
              >
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px] p-0">
              <SheetHeader className="px-6 pt-6">
                <SheetTitle className="font-display text-2xl text-gradient-warm text-left">
                  Laziz Sweets
                </SheetTitle>
              </SheetHeader>
              <div className="px-6 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl text-base font-medium hover:bg-accent hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="mt-3 bg-warm-gradient text-white rounded-full">
                  <a href={`tel:${SITE.phoneRaw}`}>
                    <Phone className="size-4" /> {SITE.phone}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Search bar */}
      {searchOpen && (
        <div className="container mx-auto max-w-7xl px-4 mt-2 animate-in fade-in slide-in-from-top-2">
          <form onSubmit={submitSearch} className="relative">
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search samosa, jalebi, cake…"
              className="pr-10 rounded-full glass shadow-soft h-12"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 grid place-items-center rounded-full bg-warm-gradient text-white"
            >
              <Search className="size-4" />
            </button>
          </form>
        </div>
      )}
    </header>
  )
}
