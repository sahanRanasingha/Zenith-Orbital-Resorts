"use client"

import { motion } from "framer-motion"

export function AiConciergeSection() {
  return (
    <section
      id="ai-concierge"
      className="py-24 px-6 bg-[url('/ai-section-background-image.png')] bg-cover bg-center bg-no-repeat relative"
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-card/100 to-card/80" />

      <div className="relative z-10 container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Meet <span className="text-accent">ARIA</span>
            <br />
            Your Cosmic Companion
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Our advanced AI concierge anticipates your every need, from adjusting cabin atmosphere to scheduling
            personalized space experiences—all while you float in luxury.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            className="bg-card border border-border rounded-xl p-8 hover:border-accent/50 transition-colors"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-accent rounded-full animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Personalized Experiences</h3>
            <p className="text-muted-foreground leading-relaxed">
              ARIA learns your preferences and curates bespoke cosmic adventures, from private aurora viewings to
              customized meditation sessions among the stars.
            </p>
          </motion.div>

          <motion.div
            className="bg-card border border-border rounded-xl p-8 hover:border-accent/50 transition-colors"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-primary rounded-full animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Seamless Comfort</h3>
            <p className="text-muted-foreground leading-relaxed">
              From adjusting gravity simulation to optimizing sleep cycles for space travel, ARIA ensures your comfort
              is maintained throughout your orbital journey.
            </p>
          </motion.div>

          <motion.div
            className="bg-card border border-border rounded-xl p-8 hover:border-accent/50 transition-colors md:col-span-2 lg:col-span-1"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-secondary rounded-full animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Instant Assistance</h3>
            <p className="text-muted-foreground leading-relaxed">
              Whether you need dining recommendations or want to schedule a spacewalk, ARIA responds instantly with
              thoughtful suggestions and seamless execution.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="inline-flex items-center gap-3 bg-card border border-border rounded-full px-6 py-3">
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">ARIA is online and ready to assist</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}