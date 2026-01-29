"use client"

import Link from "next/link"
import Image from "next/image"
import { FadeIn } from "@/components/animations/fade-in"
import { Separator } from "@/components/ui/separator"
import { appUrl } from "@/lib/urls"

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Login", href: appUrl("/login") },
]

export function Footer() {
  return (
    <FadeIn>
      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3">
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/favicon.svg"
                  alt="Sample App"
                  width={24}
                  height={24}
                />
                <span className="font-semibold">Sample App</span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                The modern platform for building, deploying, and scaling your applications.
              </p>
            </div>

            <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <Separator className="my-8" />

          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Sample App. All rights reserved.
          </p>
        </div>
      </footer>
    </FadeIn>
  )
}
