"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, Factory, Leaf } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Award,
      title: "Calidad Certificada",
      description: "Procesos certificados que garantizan la excelencia"
    },
    {
      icon: Users,
      title: "Equipo Experto",
      description: "Personal capacitado con años de experiencia"
    },
    {
      icon: Factory,
      title: "Tecnología Moderna",
      description: "Maquinaria de última generación"
    },
    {
      icon: Leaf,
      title: "Compromiso Ambiental",
      description: "Opciones ecológicas y sustentables"
    }
  ]

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left - Image with accent */}
          <div className={cn(
            "relative opacity-0",
            isVisible && "animate-slide-in-left opacity-100"
          )}>
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/images/factory.jpg"
                  alt="Planta de producción FlexBag"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Accent card */}
              <div className="absolute -bottom-8 -right-8 rounded-lg bg-[#1B3A4B] p-6 text-white shadow-xl md:p-8">
                <div className="text-4xl font-bold text-[#22C55E] md:text-5xl">18+</div>
                <div className="text-sm text-white/80">Años de experiencia</div>
              </div>

              {/* Decorative line */}
              <div className="absolute -left-4 top-1/4 h-32 w-1 bg-[#22C55E]" />
            </div>
          </div>

          {/* Right - Content */}
          <div className={cn(
            "opacity-0",
            isVisible && "animate-slide-in-right opacity-100 animation-delay-200"
          )}>
            <span className="mb-4 inline-block border-l-4 border-[#22C55E] bg-[#1B3A4B]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#1B3A4B]">
              Sobre Nosotros
            </span>
            
            <h2 className="mb-6 text-3xl font-bold text-[#1B3A4B] md:text-4xl">
              Líderes en Soluciones de
              <span className="block text-[#22C55E]">Empaque en Paraguay</span>
            </h2>

            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              Desde 2005, FlexBag se ha consolidado como la empresa líder en fabricación 
              de bolsas, rótulos y etiquetas en Paraguay. Nuestra misión es proporcionar 
              soluciones de empaque de alta calidad que impulsen el éxito de nuestros clientes.
            </p>

            <p className="mb-10 text-muted-foreground">
              Contamos con instalaciones modernas, tecnología de punta y un equipo 
              comprometido con la excelencia. Cada producto que fabricamos refleja 
              nuestro compromiso con la calidad y la satisfacción del cliente.
            </p>

            {/* Values grid */}
            <div className="mb-10 grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div 
                  key={value.title}
                  className={cn(
                    "opacity-0",
                    isVisible && "animate-fade-in-up opacity-100"
                  )}
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E]">
                      <value.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1B3A4B]">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="bg-[#1B3A4B] text-white hover:bg-[#22C55E]"
            >
              <Link href="/empresa">
                Conocer Más
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
