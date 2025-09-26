import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Zenith Orbital Resorts | Luxury Space Tourism 2030",
  description:
    "Experience the ultimate luxury in space with Zenith Orbital Resorts. Premium orbital vacations, AI concierge service, and breathtaking cosmic views await. Book your celestial escape today.",
  keywords:
    "space tourism, orbital vacations, luxury space travel, space hotels, cosmic resorts, futuristic travel, space experience, orbital hospitality",
  authors: [{ name: "Zenith Orbital Resorts" }],
  creator: "Zenith Orbital Resorts",
  publisher: "Zenith Orbital Resorts",
  robots: "index, follow",
  icons: {
    icon: "/fav.ico", 
  },
  openGraph: {
    title: "Zenith Orbital Resorts | Luxury Space Tourism 2030",
    description:
      "Experience the ultimate luxury in space with premium orbital vacations and AI concierge service.",
    type: "website",
    locale: "en_US",
    siteName: "Zenith Orbital Resorts",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith Orbital Resorts | Luxury Space Tourism 2030",
    description:
      "Experience the ultimate luxury in space with premium orbital vacations and AI concierge service.",
  },
  generator: "Zenith Orbital Resorts",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} cosmic-gradient`}>
        <Suspense>{children}</Suspense>
      </body>
    </html>
  )
}