"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function InvestorSection() {
  return (
    <section
      id="investors"
      className="py-24 px-6 bg-[url('/investor-section-background.png')] bg-cover bg-center bg-no-repeat relative"
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-card/100 to-card/80" />

      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="text-accent text-sm font-mono tracking-wider uppercase mb-4 block">
              Investment Opportunity
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              The Future of
              <span className="text-accent"> Luxury Travel</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-8">
              <p>
                Space tourism represents a $8 billion market opportunity by 2030. Zenith Orbital Resorts is positioned
                to capture the ultra-luxury segment with our revolutionary orbital hospitality platform.
              </p>

              <p>
                Our proprietary technology, strategic partnerships with leading aerospace companies, and experienced
                team of space industry veterans make us the definitive choice for discerning investors seeking exposure
                to the new space economy.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <div className="text-2xl font-bold text-accent mb-2">$500M</div>
                <div className="text-sm text-muted-foreground">Series A Target</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-2">2030</div>
                <div className="text-sm text-muted-foreground">First Launch</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-2">85%</div>
                <div className="text-sm text-muted-foreground">Projected Margins</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-2">12x</div>
                <div className="text-sm text-muted-foreground">ROI Projection</div>
              </div>
            </div>

            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4">
              Request Investor Deck
            </Button>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              className="bg-card border border-border rounded-xl p-6"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-4">Market Leadership</h3>
              <p className="text-muted-foreground leading-relaxed">
                First-mover advantage in orbital luxury hospitality with proprietary technology and exclusive launch
                partnerships.
              </p>
            </motion.div>

            <motion.div
              className="bg-card border border-border rounded-xl p-6"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-4">Proven Team</h3>
              <p className="text-muted-foreground leading-relaxed">
                Leadership team combines 50+ years of aerospace engineering, luxury hospitality, and successful startup
                experience.
              </p>
            </motion.div>

            <motion.div
              className="bg-card border border-border rounded-xl p-6"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-4">Scalable Platform</h3>
              <p className="text-muted-foreground leading-relaxed">
                Modular orbital architecture designed for rapid expansion across multiple orbital destinations and
                experience tiers.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}