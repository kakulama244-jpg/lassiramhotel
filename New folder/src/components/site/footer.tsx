"use client"

import Link from "next/link"
import {
  Cake,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Clock,
} from "lucide-react"
import { SITE, NAV_LINKS } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="mt-auto relative bg-warm-gradient-soft border-t border-border/60">
      <div className="bg-dots absolute inset-0 opacity-40 pointer-events-none" />
      <div className="container mx-auto max-w-7xl px-4 py-14 relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center size-11 rounded-2xl bg-warm-gradient text-white shadow-warm">
                <Cake className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display font-bold text-xl text-gradient-warm">
                  Laziz
                </span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  Sweets &amp; Snacks
                </span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Serving fresh sweets, crispy snacks &amp; beautiful birthday cakes
              since 1998. Crafted with pure ghee, fresh milk &amp; love.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
                { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
                { icon: Twitter, href: SITE.social.twitter, label: "Twitter" },
                { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid place-items-center size-9 rounded-full glass hover:bg-warm-gradient hover:text-white hover:border-transparent transition-all"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-primary shrink-0" />
                <a href={`tel:${SITE.phoneRaw}`} className="text-muted-foreground hover:text-primary">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-primary shrink-0" />
                <a href={`mailto:${SITE.email}`} className="text-muted-foreground hover:text-primary">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
              <Clock className="size-4 text-primary" /> Opening Hours
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-2">
                  <span className="text-muted-foreground">{h.day}</span>
                  <span className="font-medium text-foreground/90">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms &amp; Conditions</Link>
            <Link href="#" className="hover:text-primary">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
