import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contacto | FlexBag",
  description: "Contáctanos para cotizaciones y consultas sobre nuestros productos de empaque.",
}

export default function ContactoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            {/* Header */}
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
                Contacto
              </span>
              <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                ¿Cómo Podemos Ayudarte?
              </h1>
              <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
                Estamos aquí para responder tus preguntas y ayudarte a encontrar la solución perfecta para tus necesidades de empaque.
              </p>
            </div>

            {/* Contact Grid */}
            <div className="grid gap-12 lg:grid-cols-2">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
