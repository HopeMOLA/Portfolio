import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hope Mola - Full Stack Developer & AI/ML Engineer | Portfolio",
  description:
    "Professional portfolio of Hope Mola - Full Stack Developer specializing in React, Node.js, Java, C#, and AI/ML. Experienced in building scalable applications, data analytics, and machine learning solutions. Currently pursuing Data Analytics postgraduate studies.",
  keywords: [
    "Hope Mola",
    "Full Stack Developer",
    "AI/ML Engineer",
    "React Developer",
    "Node.js",
    "Java",
    "Data Analytics",
    "Machine Learning",
    "Portfolio",
    "Software Engineer",
  ],
  authors: [{ name: "Hope Mola" }],
  creator: "Hope Mola",
  generator: "v0.app",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hopemola.vercel.app",
    title: "Hope Mola - Full Stack Developer & AI/ML Engineer",
    description: "Professional portfolio showcasing full-stack development and AI/ML projects",
    siteName: "Hope Mola Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hope Mola - Full Stack Developer & AI/ML Engineer",
    description: "Professional portfolio showcasing full-stack development and AI/ML projects",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="hope-portfolio-theme">
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
