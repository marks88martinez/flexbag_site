import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { Features } from "@/components/features"
import { ProductsPreview } from "@/components/products-preview"
import { ClientsSection } from "@/components/clients-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <Features />
        <ProductsPreview />
        <ClientsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
