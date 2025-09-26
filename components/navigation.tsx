"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Rocket, Sparkles, CalendarCheck, DollarSign } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-background"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={scrollToTop}
            className="cursor-pointer text-xl sm:text-2xl font-bold text-foreground hover:text-accent transition-colors"
          >
            ZENITH<span className="text-accent">°</span>
          </button>

          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("ai-concierge")}
              className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              AI Concierge
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection("investors")}
              className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              Investors
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              onClick={() => scrollToSection("booking")}
              className="cursor-pointer hidden lg:flex bg-accent text-accent-foreground hover:bg-accent/90 nebula-glow text-sm lg:text-base"
            >
              Reserve Your Journey
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="cursor-pointer lg:hidden p-2 text-foreground hover:text-accent transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 py-6 space-y-4 flex flex-col items-center">
              <button
                onClick={() => scrollToSection("about")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base border-b border-border/50 pb-3 w-full justify-center"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection("ai-concierge")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base border-b border-border/50 pb-3 w-full justify-center"
              >
                AI Concierge
              </button>
              <button
                onClick={() => scrollToSection("booking")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base border-b border-border/50 pb-3 w-full justify-center"
              >
                Book Now
              </button>
              <button
                onClick={() => scrollToSection("investors")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base border-b border-border/50 pb-3 w-full justify-center"
              >
                Investors
              </button>
              <div className="pt-4 w-full flex justify-center">
                <Button
                  onClick={() => scrollToSection("booking")}
                  className="cursor-pointer w-full max-w-xs bg-accent text-accent-foreground hover:bg-accent/90 nebula-glow"
                >
                  Reserve Your Journey
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}