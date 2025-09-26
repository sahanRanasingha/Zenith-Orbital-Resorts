"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

type GreenStar = {
  left: string
  top: string
  delay: string
  duration: string
}

export function AboutSection() {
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
    <section id="about" className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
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

      {/* Main content with animation on scroll */}
      <motion.div
        className="relative z-10 container mx-auto max-w-6xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-balance">
              A New Era of
              <span className="text-accent"> Cosmic Hospitality</span>
            </h2>

            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                Float weightlessly through our premium suites while Earth rotates majestically below. Each orbital
                residence features floor-to-ceiling observation domes, offering unobstructed 360-degree views of the
                cosmos.
              </p>

              <p>
                Our resort orbits at the perfect altitude—close enough to witness Earth's breathtaking beauty, yet far
                enough to experience the profound silence and wonder of deep space. Every sunrise and sunset becomes a
                private celestial performance.
              </p>

              <p>
                Indulge in zero-gravity spa treatments, savor molecular gastronomy crafted by renowned space chefs, and
                participate in exclusive spacewalk excursions guided by our expert crew.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-6 sm:gap-8">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-accent mb-2">16</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Sunrises Daily</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-accent mb-2">400km</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Above Earth</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-accent mb-2">5★</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Luxury Rating</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-accent mb-2">24</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Guest Suites</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative order-first lg:order-last"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden nebula-glow">
              <img
                src="/luxury-space-hotel-interior-with-earth-view-throug.jpg"
                alt="Luxury orbital suite interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-card border border-border rounded-xl p-4 sm:p-6 backdrop-blur-sm">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Next Launch</div>
              <div className="text-lg sm:text-xl font-bold text-accent">March 2030</div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}