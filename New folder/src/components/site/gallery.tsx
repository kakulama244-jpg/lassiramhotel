"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Images, X } from "lucide-react"
import images from "@/lib/images.json"
import { cn } from "@/lib/utils"

const GALLERY = [
  { src: images.galleryBirthdayDeco, label: "Birthday Decorations", span: "lg:col-span-2 lg:row-span-2" },
  { src: images.galleryCakeTable, label: "Designer Cakes" },
  { src: images.samosa, label: "Fresh Samosa" },
  { src: images.jalebi, label: "Hot Jalebi" },
  { src: images.rasmalai, label: "Creamy Rasmalai" },
  { src: images.galleryInterior, label: "Restaurant Interior", span: "lg:col-span-2" },
  { src: images.galleryPartyHall, label: "Party Hall" },
  { src: images.galleryHappyFamily, label: "Happy Customers" },
  { src: images.gulabJamun, label: "Gulab Jamun" },
  { src: images.gallerySweetsPlatter, label: "Sweets Platter", span: "lg:col-span-2" },
]

export function Gallery() {
  const [active, setActive] = React.useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary">
            <Images className="size-4" /> Gallery
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl">
            Moments &amp; <span className="text-gradient-warm">Mouthfuls</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            A peek into our celebrations, creations &amp; happy faces.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.label + i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.4 }}
              onClick={() => setActive(g.src)}
              className={cn(
                "group relative overflow-hidden rounded-3xl shadow-soft hover:shadow-warm transition-all",
                g.span
              )}
            >
              <img
                src={g.src}
                alt={g.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 left-3 text-white font-display font-semibold text-sm sm:text-base translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                {g.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-5 right-5 grid place-items-center size-11 rounded-full glass text-white hover:bg-white/20"
            onClick={() => setActive(null)}
          >
            <X className="size-5" />
          </button>
          <img
            src={active}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] rounded-2xl shadow-warm object-contain animate-in zoom-in-90"
          />
        </div>
      )}
    </section>
  )
}
