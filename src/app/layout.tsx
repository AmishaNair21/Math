import type React from "react"
import type { Metadata } from "next"
import { Orbitron, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Tron Legacy App",
  description: "Life Decision Forge with Tron Legacy Theme",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrainsMono.variable} dark`}>
      <body
        className="font-sans antialiased bg-black text-cyan-400 min-h-screen relative"
        style={{
          backgroundImage: `
                linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
              `,
          backgroundSize: "50px 50px",
        }}
      >
        {children}
      </body>
    </html>
  )
}



