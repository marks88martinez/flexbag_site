"use client"

import Image from "next/image"

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-28">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute -left-20 -top-20 h-72 w-72 animate-pulse rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 animate-pulse rounded-full bg-secondary/10 blur-3xl" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div>
            <span className="mb-4 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
              Sobre Nosotros
            </span>
            <h1 className="mb-6 text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl lg:text-5xl">
              Más de una Década de{" "}
              <span className="text-secondary">Excelencia</span> en Empaques
            </h1>
            <p className="mb-6 text-pretty text-lg text-primary-foreground/80">
              FlexBag es una empresa paraguaya líder en la fabricación de bolsas plásticas, 
              rótulos y etiquetas. Nos dedicamos a proporcionar soluciones de empaque de 
              alta calidad que impulsan el éxito de nuestros clientes.
            </p>
            <p className="text-primary-foreground/70">
              Nuestra misión es ser el socio estratégico de las empresas paraguayas, 
              ofreciendo productos innovadores, sostenibles y personalizados que superen 
              las expectativas del mercado.
            </p>
          </div>

          {/* Logo Display */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-4 animate-pulse rounded-2xl bg-secondary/20 blur-xl" />
              <div className="relative rounded-2xl bg-card p-8 shadow-2xl">
                <Image
                  src="/images/flexbag-logo.jpeg"
                  alt="FlexBag Logo"
                  width={320}
                  height={120}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
