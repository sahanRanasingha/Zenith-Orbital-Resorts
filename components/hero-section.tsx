"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

type Star = {
  left: string
  top: string
  animationDelay: string
  animationDuration: string
}

export function HeroSection() {
  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
  }

  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 20 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
    }))
    setStars(generatedStars)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-orbital-space-station-with-earth-in-backgro.jpg"
          alt="Zenith Orbital Resort in space"
          className="w-full h-full object-cover opacity-60"
        />
        {/* 🔥 Color gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
      </div>

      {/* Stars - only after hydration */}
      <div className="absolute inset-0 z-10">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent rounded-full animate-pulse"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.animationDelay,
              animationDuration: star.animationDuration,
            }}
          />
        ))}
      </div>

      {/* Animated Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-20 text-center max-w-6xl mx-auto px-4 sm:px-6"
      >
        <div className="mb-4 sm:mb-6">
          <span className="text-accent text-xs sm:text-sm font-mono tracking-wider uppercase">
            Launching 2030
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 text-balance leading-tight">
          Beyond Earth,
          <br />
          <span className="text-transparent bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text">
            Beyond Luxury
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
          Experience the cosmos like never before. Zenith Orbital Resorts offers the ultimate luxury escape among the
          stars, where cutting-edge technology meets unparalleled comfort.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 nebula-glow"
          >
            Reserve Your Orbit
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 bg-transparent"
          >
            Explore Experience
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">7 Days</div>
            <div className="text-sm sm:text-base">Orbital Journey</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">24/7</div>
            <div className="text-sm sm:text-base">AI Concierge</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">∞</div>
            <div className="text-sm sm:text-base">Cosmic Views</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
