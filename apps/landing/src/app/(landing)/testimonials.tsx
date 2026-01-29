"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollReveal, scrollStaggerItem } from "@/components/animations/scroll-reveal"

const testimonials = [
  {
    quote:
      "This platform transformed how we build products. What used to take weeks now takes hours.",
    author: "Ana Silva",
    role: "CTO, TechCo",
    initials: "AS",
  },
  {
    quote:
      "The developer experience is incredible. Everything just works, from dev to production.",
    author: "Carlos Mendes",
    role: "Lead Engineer, StartupX",
    initials: "CM",
  },
  {
    quote:
      "We scaled from 100 to 1M users without changing a single line of infrastructure code.",
    author: "Maria Costa",
    role: "Founder, ScaleApp",
    initials: "MC",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Loved by Developers
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            See what teams are saying about building with our platform.
          </p>
        </ScrollReveal>

        <ScrollReveal stagger staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div
                key={t.author}
                variants={scrollStaggerItem}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <Quote className="h-8 w-8 text-primary/30 mb-4" />
                    <p className="text-foreground mb-6 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{t.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{t.author}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
