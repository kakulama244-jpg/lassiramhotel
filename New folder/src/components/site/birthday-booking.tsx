"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { PartyPopper, CalendarDays, Clock, Users, Cake, Palette, Music, Camera, Utensils, Send, CheckCircle2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import images from "@/lib/images.json"
import { cn } from "@/lib/utils"

const THEMES = [
  { id: "balloon", label: "Balloon Decoration", icon: "🎈", desc: "Vibrant balloon arches & backdrops" },
  { id: "kids", label: "Kids Theme", icon: "🧸", desc: "Cartoon characters & fun props" },
  { id: "floral", label: "Floral Decoration", icon: "💐", desc: "Elegant fresh flower arrangements" },
]

const CAKES = [
  "Chocolate Cake", "Black Forest", "Butterscotch", "Pineapple",
  "Red Velvet", "Fruit Cake", "Customized Birthday Cake",
]

const ADDONS = [
  { id: "dj", label: "DJ & Music", icon: Music, price: "₹2,000" },
  { id: "photography", label: "Photography", icon: Camera, price: "₹3,500" },
  { id: "catering", label: "Full Catering", icon: Utensils, price: "₹250/plate" },
]

export function BirthdayBooking() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const [form, setForm] = React.useState({
    name: "", phone: "", email: "",
    eventDate: "", eventTime: "", guests: "20",
    cakeType: "Chocolate Cake", theme: "",
    dj: false, photography: false, catering: false,
    instructions: "",
  })

  const set = (k: string, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.eventDate || !form.eventTime || !form.theme) {
      toast({
        title: "Please fill all required fields",
        description: "Name, phone, date, time & theme are required.",
        variant: "destructive",
      })
      return
    }
    setLoading(true)
    try {
      const res = await fetch("/api/birthday-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setDone(true)
        toast({
          title: "Booking request sent! 🎉",
          description: "Our team will call you within 2 hours to confirm details.",
        })
      } else {
        throw new Error(data.error)
      }
    } catch {
      toast({
        title: "Booking failed",
        description: "Please try again or call us directly.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="birthday" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-warm-gradient-soft" />
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Left: visual + info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-warm min-h-[420px]"
          >
            <img
              src={images.galleryBirthdayDeco}
              alt="Birthday party decoration"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-7 sm:p-9 text-white">
              <span className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-sm font-medium">
                <Sparkles className="size-4" /> Make it unforgettable
              </span>
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                Book a Magical <br /> Birthday Celebration
              </h2>
              <p className="mt-3 text-white/85 max-w-md">
                Theme decor, dream cakes, DJ, photography &amp; catering — we
                handle everything so you enjoy every moment.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                {[
                  { icon: Palette, label: "Custom Themes" },
                  { icon: Cake, label: "Designer Cakes" },
                  { icon: Camera, label: "Pro Photography" },
                ].map((b) => (
                  <span key={b.label} className="inline-flex items-center gap-2 text-sm font-medium">
                    <b.icon className="size-4 text-brand-gold" /> {b.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl shadow-soft p-6 sm:p-8"
          >
            {done ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="grid place-items-center size-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-5">
                  <CheckCircle2 className="size-10 text-green-600" />
                </div>
                <h3 className="font-display font-bold text-2xl">Request Received!</h3>
                <p className="mt-2 text-muted-foreground max-w-sm">
                  Thank you, <span className="font-semibold text-foreground">{form.name}</span>!
                  Our celebration team will call you on{" "}
                  <span className="font-semibold text-foreground">{form.phone}</span> shortly.
                </p>
                <Button
                  className="mt-6 rounded-full bg-warm-gradient text-white"
                  onClick={() => {
                    setDone(false)
                    setForm({
                      name: "", phone: "", email: "",
                      eventDate: "", eventTime: "", guests: "20",
                      cakeType: "Chocolate Cake", theme: "",
                      dj: false, photography: false, catering: false,
                      instructions: "",
                    })
                  }}
                >
                  Book another event
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <PartyPopper className="size-5 text-brand-orange" />
                  <h3 className="font-display font-bold text-xl">Birthday Booking Form</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name *">
                    <Input
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Your name"
                      className="rounded-xl h-11"
                    />
                  </Field>
                  <Field label="Phone *">
                    <Input
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="10-digit mobile"
                      className="rounded-xl h-11"
                    />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Event Date *" icon={CalendarDays}>
                    <Input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => set("eventDate", e.target.value)}
                      className="rounded-xl h-11"
                    />
                  </Field>
                  <Field label="Event Time *" icon={Clock}>
                    <Input
                      type="time"
                      value={form.eventTime}
                      onChange={(e) => set("eventTime", e.target.value)}
                      className="rounded-xl h-11"
                    />
                  </Field>
                  <Field label="Guests *" icon={Users}>
                    <Input
                      type="number"
                      min="1"
                      value={form.guests}
                      onChange={(e) => set("guests", e.target.value)}
                      className="rounded-xl h-11"
                    />
                  </Field>
                </div>

                <Field label="Cake Type *">
                  <Select value={form.cakeType} onValueChange={(v) => set("cakeType", v)}>
                    <SelectTrigger className="rounded-xl h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CAKES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Decoration Theme *">
                  <div className="grid sm:grid-cols-3 gap-3">
                    {THEMES.map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => set("theme", t.id)}
                        className={cn(
                          "text-left rounded-2xl p-3 border-2 transition-all",
                          form.theme === t.id
                            ? "border-primary bg-accent shadow-warm"
                            : "border-border glass hover:border-primary/50"
                        )}
                      >
                        <div className="text-2xl">{t.icon}</div>
                        <div className="font-semibold text-sm mt-1">{t.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{t.desc}</div>
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Add-on Services">
                  <div className="grid sm:grid-cols-3 gap-3">
                    {ADDONS.map((a) => (
                      <button
                        type="button"
                        key={a.id}
                        onClick={() => set(a.id, !form[a.id as "dj"])}
                        className={cn(
                          "flex items-center gap-2.5 rounded-2xl p-3 border-2 transition-all text-left",
                          form[a.id as "dj"]
                            ? "border-primary bg-accent shadow-warm"
                            : "border-border glass hover:border-primary/50"
                        )}
                      >
                        <a.icon className="size-5 text-brand-orange shrink-0" />
                        <div className="leading-tight">
                          <div className="font-semibold text-sm">{a.label}</div>
                          <div className="text-xs text-muted-foreground">from {a.price}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Special Instructions">
                  <Textarea
                    value={form.instructions}
                    onChange={(e) => set("instructions", e.target.value)}
                    placeholder="Any specific requests, allergies, theme colors…"
                    className="rounded-xl resize-none"
                    rows={3}
                  />
                </Field>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-warm-gradient text-white shadow-warm h-12 text-base hover:opacity-90"
                >
                  {loading ? "Sending request…" : (
                    <><Send className="size-4" /> Request Booking</>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  children,
  icon: Icon,
}: {
  label: string
  children: React.ReactNode
  icon?: React.ComponentType<{ className?: string }>
}) {
  return (
    <div className="space-y-1.5">
      <Label className="flex items-center gap-1.5 text-sm font-medium">
        {Icon && <Icon className="size-3.5 text-muted-foreground" />}
        {label}
      </Label>
      {children}
    </div>
  )
}
