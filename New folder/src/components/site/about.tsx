"use client"

import { motion } from "framer-motion"
import {
  Leaf,
  Sparkles,
  ChefHat,
  SunMedium,
  HeartHandshake,
  Award,
} from "lucide-react"
import images from "@/lib/images.json"

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "Pure desi ghee, fresh milk & hand-picked spices sourced every morning from trusted local farms.",
  },
  {
    icon: Sparkles,
    title: "Hygienic Kitchen",
    desc: "FSSAI-certified, spotless kitchens where every sweet & snack is crafted with the highest hygiene.",
  },
  {
    icon: SunMedium,
    title: "Daily Fresh Sweets",
    desc: "Nothing sits overnight. Our mithai is made fresh in small batches throughout the day.",
  },
  {
    icon: ChefHat,
    title: "Experienced Chefs",
    desc: "Our halwais bring 25+ years of traditional recipes & mastery to every batch they craft.",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-soft ring-4 ring-background">
                  <img
                    src={images.galleryInterior}
                    alt="Restaurant interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden shadow-soft ring-4 ring-background">
                  <img
                    src={images.gallerySnacksPlatter}
                    alt="Snacks platter"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="pt-10 space-y-4">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-soft ring-4 ring-background">
                  <img
                    src={images.galleryCakeTable}
                    alt="Cake table decoration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-soft ring-4 ring-background">
                  <img
                    src={images.galleryBirthdayCeleb}
                    alt="Birthday celebration"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-2xl px-5 py-3 shadow-warm flex items-center gap-3"
            >
              <Award className="size-8 text-brand-gold" />
              <div className="leading-tight">
                <div className="font-display font-bold text-xl">Since 1998</div>
                <div className="text-xs text-muted-foreground">A legacy of taste</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-sm font-medium text-primary">
              <HeartHandshake className="size-4" /> Our Story
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              A Sweet Legacy,{" "}
              <span className="text-gradient-warm">Crafted with Love</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              What began in 1998 as a tiny corner shop with a single copper kadhai
              has grown into the city&apos;s most-loved sweet house. Three
              generations of our family have guarded the same recipes — slow-cooked
              khoya, hand-rolled samosas, and cakes decorated one petal at a time.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Every morning before sunrise, our halwais light the fires and start
              fresh. No preservatives, no shortcuts — just pure ingredients and
              decades of mastery, served warm to your table.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass rounded-2xl p-5 shadow-soft hover:shadow-warm transition-shadow group"
                >
                  <div className="grid place-items-center size-11 rounded-xl bg-warm-gradient text-white mb-3 group-hover:scale-110 transition-transform">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
