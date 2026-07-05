"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { CalendarCheck, CalendarDays, Clock, Users, User, Phone, StickyNote, CheckCircle2 } from "lucide-react"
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
import { SITE } from "@/lib/site-config"

const TIME_SLOTS = [
  "11:00 AM", "12:30 PM", "2:00 PM", "6:00 PM",
  "7:30 PM", "9:00 PM", "10:00 PM",
]

export function Reservation() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const [form, setForm] = React.useState({
    name: "", phone: "", date: "", time: "", people: "2", notes: "",
  })

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      })
      return
    }
    setLoading(true)
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setDone(true)
        toast({
          title: "Table reserved! 🍽️",
          description: `See you on ${form.date} at ${form.time}.`,
        })
      } else throw new Error(data.error)
    } catch {
      toast({ title: "Reservation failed", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="reservation" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-warm-gradient-soft" />
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-[2rem] shadow-warm overflow-hidden"
        >
          <div className="grid md:grid-cols-[1.1fr_1fr]">
            {/* Info side */}
            <div className="bg-warm-gradient text-white p-8 sm:p-10 flex flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-sm font-medium">
                <CalendarCheck className="size-4" /> Reserve a Table
              </span>
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                Dine In With Us Tonight
              </h2>
              <p className="mt-3 text-white/85">
                Reserve your table in seconds and skip the wait. Perfect for
                family dinners, quick bites &amp; sweet cravings.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/90">
                {SITE.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-3">
                    <span>{h.day}</span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-white/80">
                Or call us:{" "}
                <a href={`tel:${SITE.phoneRaw}`} className="font-bold underline underline-offset-2">
                  {SITE.phone}
                </a>
              </p>
            </div>

            {/* Form side */}
            <div className="p-8 sm:p-10">
              {done ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-6">
                  <div className="grid place-items-center size-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                    <CheckCircle2 className="size-8 text-green-600" />
                  </div>
                  <h3 className="font-display font-bold text-2xl">Table Reserved!</h3>
                  <p className="mt-2 text-muted-foreground">
                    Confirmation sent for {form.people} guest(s) on{" "}
                    <span className="font-semibold text-foreground">{form.date}</span> at{" "}
                    <span className="font-semibold text-foreground">{form.time}</span>.
                  </p>
                  <Button
                    className="mt-5 rounded-full bg-warm-gradient text-white"
                    onClick={() => {
                      setDone(false)
                      setForm({ name: "", phone: "", date: "", time: "", people: "2", notes: "" })
                    }}
                  >
                    Book another table
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Name *" icon={User}>
                      <Input
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Your name"
                        className="rounded-xl h-11"
                      />
                    </Field>
                    <Field label="Phone *" icon={Phone}>
                      <Input
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="Mobile number"
                        className="rounded-xl h-11"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <Field label="Date *" icon={CalendarDays}>
                      <Input
                        type="date"
                        value={form.date}
                        onChange={(e) => set("date", e.target.value)}
                        className="rounded-xl h-11"
                      />
                    </Field>
                    <Field label="Time *" icon={Clock}>
                      <Select value={form.time} onValueChange={(v) => set("time", v)}>
                        <SelectTrigger className="rounded-xl h-11">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {TIME_SLOTS.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field label="People *" icon={Users}>
                      <Select value={form.people} onValueChange={(v) => set("people", v)}>
                        <SelectTrigger className="rounded-xl h-11">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }).map((_, i) => (
                            <SelectItem key={i + 1} value={String(i + 1)}>
                              {i + 1} {i === 0 ? "person" : "people"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <Field label="Special Requests" icon={StickyNote}>
                    <Textarea
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      placeholder="Window seat, high chair, birthday surprise…"
                      className="rounded-xl resize-none"
                      rows={3}
                    />
                  </Field>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-warm-gradient text-white shadow-warm h-12 hover:opacity-90"
                  >
                    {loading ? "Reserving…" : "Reserve My Table"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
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
