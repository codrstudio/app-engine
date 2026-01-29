"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Shield,
  BarChart3,
  Palette,
  Globe,
  Cpu,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ScrollReveal, scrollStaggerItem } from "@/components/animations/scroll-reveal"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for performance with edge computing and smart caching strategies.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description:
      "Enterprise-grade security with end-to-end encryption and automatic threat detection.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description:
      "Monitor your application with detailed dashboards, alerts, and usage insights.",
  },
  {
    icon: Palette,
    title: "Beautiful Design",
    description:
      "Professionally crafted components with dark mode and full customization support.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description:
      "Deploy worldwide with automatic scaling and multi-region redundancy.",
  },
  {
    icon: Cpu,
    title: "AI-Powered",
    description:
      "Built-in AI capabilities for smart automation, insights, and content generation.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Everything You Need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete toolkit for modern applications. From development to deployment,
            we have you covered.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={scrollStaggerItem}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
