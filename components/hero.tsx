"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section 
      className="relative overflow-hidden py-20 md:py-28 lg:py-36"
      style={{ backgroundColor: '#1B3A4B' }}
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="h-full w-full" 
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      {/* Accent lines */}
      <div className="absolute left-0 top-1/3 h-px w-24 bg-gradient-to-r from-[#22C55E] to-transparent" />
      <div className="absolute right-0 bottom-1/3 h-px w-24 bg-gradient-to-l from-[#22C55E] to-transparent" />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div>
            {/* Corporate badge */}
            <div 
              className={`mb-6 inline-flex items-center gap-2 border-l-4 border-[#22C55E] bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-widest text-white/80 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              Líderes en empaque desde 2005
            </div>

            {/* Main Heading */}
            <h1 
              className={`mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="block text-balance">Soluciones de</span>
              <span className="block text-balance">Empaque</span>
              <span className="block text-[#22C55E]">Profesionales</span>
            </h1>

            {/* Subtitle */}
            <p 
              className={`mb-8 max-w-lg text-lg leading-relaxed text-white/70 transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Fabricamos bolsas, rótulos y etiquetas de alta calidad para empresas que buscan 
              excelencia en su presentación y empaque.
            </p>

            {/* Key points */}
            <div 
              className={`mb-10 space-y-3 transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {[
                "Más de 18 años de experiencia",
                "Producción local en Paraguay",
                "Certificaciones de calidad"
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#22C55E]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col gap-4 sm:flex-row transition-all duration-700 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Button
                asChild
                size="lg"
                className="group h-12 px-8 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
              >
                <Link href="/catalogo">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/contacto">Solicitar Cotización</Link>
              </Button>
            </div>
          </div>

          {/* Right - Image Grid */}
          <div 
            className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/images/factory.jpg"
                  alt="Planta de producción FlexBag"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A4B]/60 to-transparent" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/quality-control.jpg"
                  alt="Control de calidad"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A4B]/60 to-transparent" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/products-showcase.jpg"
                  alt="Productos FlexBag"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A4B]/60 to-transparent" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/images/team.jpg"
                  alt="Equipo FlexBag"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A4B]/60 to-transparent" />
              </div>
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-6 rounded-xl border border-white/10 bg-[#1B3A4B]/90 px-8 py-4 backdrop-blur-sm lg:left-auto lg:right-8 lg:translate-x-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#22C55E]">18+</div>
                <div className="text-xs text-white/60">Años</div>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#22C55E]">500+</div>
                <div className="text-xs text-white/60">Clientes</div>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#22C55E]">1M+</div>
                <div className="text-xs text-white/60">Productos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
