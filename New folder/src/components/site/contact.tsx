"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2, Contact as ContactIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { SITE } from "@/lib/site-config"

export function Contact() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", message: "" })

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast({ title: "Please fill all required fields", variant: "destructive" })
      return
    }
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setDone(true)
        toast({ title: "Message sent! 💬", description: "We'll reply within 24 hours." })
      } else throw new Error(data.error)
    } catch {
      toast({ title: "Failed to send message", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const contactCards = [
    {
      icon: Phone,
      label: "Call Us",
      value: SITE.phone,
      href: `tel:${SITE.phoneRaw}`,
      tone: "bg-brand-orange",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: SITE.phone,
      href: `https://wa.me/${SITE.whatsapp}`,
      tone: "bg-[#25D366]",
    },
    {
      icon: Mail,
      label: "Email Us",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      tone: "bg-brand-red",
    },
  ]

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary">
            <ContactIcon className="size-4" /> Get in Touch
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl">
            We&apos;d Love to <span className="text-gradient-warm">Hear From You</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Orders, bookings, catering queries — reach out any way you like.
          </p>
        </div>

        {/* Contact cards */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {contactCards.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass rounded-3xl p-5 shadow-soft hover:shadow-warm transition-all flex items-center gap-4 group"
            >
              <div className={`grid place-items-center size-12 rounded-2xl ${c.tone} text-white shrink-0 group-hover:scale-110 transition-transform`}>
                <c.icon className="size-5" />
              </div>
              <div className="leading-tight min-w-0">
                <div className="text-sm text-muted-foreground">{c.label}</div>
                <div className="font-semibold truncate">{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          {/* Map + address */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="rounded-3xl overflow-hidden shadow-soft ring-1 ring-border/60 min-h-[300px]">
              <iframe
                title="Laziz Sweets location"
                src={SITE.mapEmbed}
                className="w-full h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="glass rounded-3xl p-5 shadow-soft flex items-start gap-4">
              <div className="grid place-items-center size-12 rounded-2xl bg-warm-gradient text-white shrink-0">
                <MapPin className="size-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg">Visit Our Shop</h3>
                <p className="text-sm text-muted-foreground mt-1">{SITE.address}</p>
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="size-4 text-brand-orange" />
                  Open daily · 8:00 AM – 10:30 PM
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-6 sm:p-8 shadow-soft"
          >
            {done ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="grid place-items-center size-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                  <CheckCircle2 className="size-8 text-green-600" />
                </div>
                <h3 className="font-display font-bold text-2xl">Message Sent!</h3>
                <p className="mt-2 text-muted-foreground">
                  Thanks for reaching out. We&apos;ll get back to you soon.
                </p>
                <Button
                  className="mt-5 rounded-full bg-warm-gradient text-white"
                  onClick={() => {
                    setDone(false)
                    setForm({ name: "", email: "", phone: "", message: "" })
                  }}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <h3 className="font-display font-bold text-xl">Send a Message</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-sm">Name *</Label>
                    <Input
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Your name"
                      className="rounded-xl h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Phone</Label>
                    <Input
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="Optional"
                      className="rounded-xl h-11"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Email *</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-xl h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm">Message *</Label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="How can we help?"
                    className="rounded-xl resize-none"
                    rows={4}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-warm-gradient text-white shadow-warm h-12 hover:opacity-90"
                >
                  {loading ? "Sending…" : (<><Send className="size-4" /> Send Message</>)}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
