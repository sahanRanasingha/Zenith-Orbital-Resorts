"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

type GreenStar = {
  left: string
  top: string
  delay: string
  duration: string
}

export function BookingSection() {
  const [stars, setStars] = useState<GreenStar[]>([])

  useEffect(() => {
    const generated: GreenStar[] = Array.from({ length: 80 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${3 + Math.random() * 3}s`,
    }))
    setStars(generated)
  }, [])

  return (
    <section id="booking" className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
      {/* Floating green stars */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float-up"
            style={{
              left: star.left,
              top: star.top,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              backgroundColor: "#c1ff72",
              opacity: Math.random() * 0.5 + 0.5,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Main Content with Bouncer Animation */}
      <motion.div
        className="relative z-10 container mx-auto max-w-4xl lg:max-w-6xl text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 100,
          damping: 15,
          mass: 0.5,
        }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="mb-8 sm:mb-12">
          <span className="text-accent text-xs sm:text-sm font-mono tracking-wider uppercase mb-4 block">
            Limited Availability
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance">
            Your Cosmic Journey
            <br />
            <span className="text-accent">Awaits</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
            Only 48 exclusive orbital experiences available for our inaugural year. Secure your place among the stars
            with a fully refundable deposit.
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-12 mb-8 sm:mb-12 max-w-5xl mx-auto w-full">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">$2.5M</div>
              <div className="text-sm sm:text-base text-muted-foreground">Per Journey</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">7 Days</div>
              <div className="text-sm sm:text-base text-muted-foreground">Orbital Stay</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">All-Inclusive</div>
              <div className="text-sm sm:text-base text-muted-foreground">Premium Experience</div>
            </div>
          </div>

          {/* Features & Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
            <div className="space-y-4 text-left">
              {[
                "Round-trip transportation via luxury space shuttle",
                "Private orbital suite with panoramic Earth views",
                "Gourmet space cuisine and premium beverages",
                "Guided spacewalk experience and cosmic photography",
                "24/7 ARIA AI concierge and medical support",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm sm:text-base text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <img
                src="/booking-illustration.png"
                alt="Cosmic booking visual"
                className="rounded-xl shadow-md w-full sm:w-1/2 max-w-md object-cover"
              />
            </div>
          </div>

          {/* Reserve Button */}
          <Button
            size="lg"
            className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 text-base sm:text-lg px-8 sm:px-12 py-3 sm:py-4 nebula-glow"
          >
            Reserve Now - $50K Deposit
          </Button>

          <p className="text-xs sm:text-sm text-muted-foreground mt-4">
            Fully refundable until 90 days before launch
          </p>
        </div>

        {/* Support CTA */}
        <div className="text-center">
          <p className="text-sm sm:text-base text-muted-foreground mb-4">Questions about your cosmic journey?</p>
          <Button
            variant="outline"
            className="w-full sm:w-auto border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            Speak with Our Space Specialists
          </Button>
        </div>
      </motion.div>
    </section>
  )
}