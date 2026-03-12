import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutValues } from "@/components/about-values"
import { AboutTimeline } from "@/components/about-timeline"
import { AboutStats } from "@/components/about-stats"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre Nosotros | FlexBag",
  description: "Conoce la historia, misión y valores de FlexBag, líderes en soluciones de empaque en Paraguay.",
}

export default function EmpresaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <AboutHero />
        <AboutStats />
        <AboutValues />
        <AboutTimeline />
      </main>
      <Footer />
    </div>
  )
}
