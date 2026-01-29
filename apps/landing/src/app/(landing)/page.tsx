import { createPageMetadata } from "@/lib/metadata"
import { Navbar } from "./navbar"
import { Hero } from "./hero"
import { Features } from "./features"
import { HowItWorks } from "./how-it-works"
import { Testimonials } from "./testimonials"
import { CtaSection } from "./cta-section"
import { Footer } from "./footer"

export const metadata = createPageMetadata({
  title: "Sample App - Build Something Great",
  description:
    "The modern platform for building, deploying, and scaling your applications. Start fast, iterate quickly, and ship with confidence.",
  path: "/",
})

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
