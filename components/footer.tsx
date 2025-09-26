"use client"

import { useEffect, useState } from "react"
import { Facebook, Linkedin, Instagram } from "lucide-react"

type Star = {
  left: string
  top: string
  delay: string
  duration: string
}

export function Footer() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 60 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${3 + Math.random() * 3}s`,
    }))
    setStars(generatedStars)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative py-16 px-6 border-t border-border overflow-hidden">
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

      {/* Main Footer Content */}
      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-12 text-center md:text-left">
          {/* Logo + Description + Social Icons */}
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold text-foreground mb-4 hover:text-accent transition-colors cursor-pointer"
            >
              ZENITH<span className="text-accent">°</span>
            </button>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
              Pioneering the future of luxury space tourism with unparalleled orbital experiences and cutting-edge
              hospitality technology.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a
                href="#"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-accent/50 transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <Facebook className="w-5 h-5 text-muted-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-accent/50 transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="w-5 h-5 text-muted-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-accent/50 transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="w-5 h-5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Experience Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4">Experience</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-foreground transition-colors">
                  Orbital Suites
                </a>
              </li>
              <li>
                <a href="#ai-concierge" className="hover:text-foreground transition-colors">
                  AI Concierge
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Spacewalk Tours
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cosmic Dining
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#investors" className="hover:text-foreground transition-colors">
                  Investors
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Safety
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 text-center">
            <div className="text-sm text-muted-foreground">
              © 2025 Zenith Orbital Resorts. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
