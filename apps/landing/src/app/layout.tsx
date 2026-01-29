import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "next-themes"
import { inter } from "@/lib/fonts"
import "./globals.css"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://example.com"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Sample App - Build Something Great",
    template: "%s | Sample App",
  },
  description: "Sample brand configuration for App Engine.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  other: {
    "script:ld+json": JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Sample App",
        url: BASE_URL,
        logo: `${BASE_URL}/favicon.svg`,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Sample App",
        url: BASE_URL,
      },
    ]),
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7ED" },
    { media: "(prefers-color-scheme: dark)", color: "#2A2135" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Sample App",
                url: BASE_URL,
                logo: `${BASE_URL}/favicon.svg`,
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Sample App",
                url: BASE_URL,
              },
            ]),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
