"use client"

import * as React from "react"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { FloatingButtons } from "@/components/site/floating-buttons"
import { LoadingScreen } from "@/components/site/loading-screen"
import { Hero } from "@/components/site/hero"
import { About } from "@/components/site/about"
import { MenuSection } from "@/components/site/menu-section"
import { BirthdayBooking } from "@/components/site/birthday-booking"
import { Gallery } from "@/components/site/gallery"
import { Reservation } from "@/components/site/reservation"
import { Testimonials } from "@/components/site/testimonials"
import { Contact } from "@/components/site/contact"
import { CartDrawer } from "@/components/site/cart-drawer"

export default function Home() {
  const [searchQuery, setSearchQuery] = React.useState("")

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      <LoadingScreen />
      <Navbar onSearch={setSearchQuery} />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <BirthdayBooking />
        <Gallery />
        <Reservation />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingButtons />
    </div>
  )
}
