"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ShoppingBag, UtensilsCrossed, PartyPopper, Star, Truck, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import images from "@/lib/images.json"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-warm-gradient-soft" />
      <div className="absolute inset-0 -z-10 bg-dots opacity-50" />
      <div className="absolute -top-24 -right-24 size-72 rounded-full bg-brand-gold/30 blur-3xl -z-10" />
      <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-brand-orange/20 blur-3xl -z-10" />

      <div className="container mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">
        {/* Text */}
        <div className="text-center lg:text-left">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium shadow-soft"
          >
            <Sparkles className="size-4 text-brand-gold" />
            Authentic Indian Mithai &amp; Party Specialists
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 font-display font-extrabold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl"
          >
            Fresh Sweets, Crispy Snacks &amp;{" "}
            <span className="text-gradient-warm">Beautiful Birthday</span>{" "}
            Celebrations
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0"
          >
            From melt-in-mouth gulab jamun to show-stopping birthday cakes —
            handcrafted fresh daily with pure ghee &amp; love. Order online or
            book your dream celebration.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              className="rounded-full bg-warm-gradient text-white shadow-warm hover:opacity-90 h-12 px-7 text-base"
              onClick={() => scrollTo("menu")}
            >
              <ShoppingBag className="size-5" /> Order Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full glass shadow-soft h-12 px-7 text-base hover:bg-accent"
              onClick={() => scrollTo("menu")}
            >
              <UtensilsCrossed className="size-5" /> View Menu
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full glass shadow-soft h-12 px-7 text-base hover:bg-accent"
              onClick={() => scrollTo("birthday")}
            >
              <PartyPopper className="size-5" /> Book Birthday
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3 justify-center lg:justify-start text-sm"
          >
            {[
              { icon: Truck, label: "Free delivery over ₹499" },
              { icon: ShieldCheck, label: "100% Hygienic Kitchen" },
              { icon: Star, label: "4.9 ★ 2,500+ reviews" },
            ].map((b) => (
              <span key={b.label} className="flex items-center gap-2 text-muted-foreground">
                <b.icon className="size-4 text-brand-orange" />
                {b.label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Image collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[440px] sm:h-[520px] lg:h-[580px]"
        >
          {/* Big image */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-10 w-[78%] sm:w-[64%] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-warm ring-4 ring-background">
            <img
              src={images.gallerySweetsPlatter}
              alt="Assorted Indian sweets platter"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Top-left small */}
          <div className="absolute top-4 left-2 sm:left-6 w-[42%] sm:w-[38%] aspect-square rounded-[1.6rem] overflow-hidden shadow-soft ring-4 ring-background animate-float">
            <img
              src={images.chocolateCake}
              alt="Chocolate birthday cake"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Bottom-left */}
          <div className="absolute bottom-2 left-4 sm:left-10 w-[44%] sm:w-[40%] aspect-[4/3] rounded-[1.6rem] overflow-hidden shadow-soft ring-4 ring-background animate-float-slow">
            <img
              src={images.jalebi}
              alt="Fresh jalebi"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Bottom-right floating card */}
          <div className="absolute bottom-8 right-2 sm:right-6 glass rounded-2xl px-4 py-3 shadow-warm flex items-center gap-3">
            <div className="grid place-items-center size-11 rounded-xl bg-warm-gradient text-white">
              <PartyPopper className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-lg">10,000+</div>
              <div className="text-xs text-muted-foreground">Parties hosted</div>
            </div>
          </div>
          {/* Rating chip */}
          <div className="absolute top-2 right-2 sm:top-6 sm:right-10 glass rounded-2xl px-3 py-2 shadow-soft flex items-center gap-2">
            <Star className="size-4 fill-brand-gold text-brand-gold" />
            <span className="text-sm font-semibold">4.9 / 5</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
