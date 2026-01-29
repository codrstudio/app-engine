"use client"

import { motion } from "framer-motion"
import { Rocket, Code2, Send } from "lucide-react"
import { ScrollReveal, scrollStaggerItem } from "@/components/animations/scroll-reveal"

const steps = [
  {
    icon: Code2,
    title: "1. Build",
    description:
      "Start with our templates and components. Write your logic, we handle the infrastructure.",
  },
  {
    icon: Rocket,
    title: "2. Deploy",
    description:
      "Push your code and watch it deploy globally in seconds. Zero-config CI/CD included.",
  },
  {
    icon: Send,
    title: "3. Scale",
    description:
      "Serve millions of users automatically. Pay only for what you use, scale without limits.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Get from idea to production in three simple steps.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger staggerDelay={0.15}>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-border" />

            {steps.map((step) => (
              <motion.div
                key={step.title}
                variants={scrollStaggerItem}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-background border-2 border-primary shadow-lg">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
