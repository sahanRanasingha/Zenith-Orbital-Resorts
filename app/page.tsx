"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { AiConciergeSection } from "@/components/ai-concierge-section"
import { BookingSection } from "@/components/booking-section"
import { InvestorSection } from "@/components/investor-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const triggerElement = document.getElementById("ai-concierge") 
      if (!triggerElement) return

      const triggerPosition = triggerElement.getBoundingClientRect().top
      const windowHeight = window.innerHeight

      if (triggerPosition < windowHeight * 0.5) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="min-h-screen overflow-x-hidden relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      {/* Add ID for detection */}
      <div id="ai-concierge">
        <AiConciergeSection />
      </div>
      <BookingSection />
      <InvestorSection />
      <Footer />

      {/* Scroll-to-top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </main>
  )
}
