"use client"

import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"
import { Building2, ShoppingCart, Factory, Utensils, Pill, Shirt } from "lucide-react"

export function ClientsSection() {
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

  const industries = [
    { icon: ShoppingCart, name: "Retail", count: "150+" },
    { icon: Factory, name: "Industria", count: "80+" },
    { icon: Utensils, name: "Alimentos", count: "120+" },
    { icon: Pill, name: "Farmacéutica", count: "45+" },
    { icon: Shirt, name: "Textil", count: "60+" },
    { icon: Building2, name: "Corporativo", count: "50+" },
  ]

  return (
    <section 
      ref={sectionRef} 
      className="py-16 md:py-24"
      style={{ backgroundColor: '#f8fafc' }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn(
          "mb-12 text-center opacity-0",
          isVisible && "animate-fade-in-up opacity-100"
        )}>
          <span className="mb-4 inline-block border-l-4 border-[#22C55E] bg-[#1B3A4B]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#1B3A4B]">
            Sectores que Atendemos
          </span>
          <h2 className="mb-4 text-3xl font-bold text-[#1B3A4B] md:text-4xl">
            Soluciones para Cada Industria
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Más de 500 empresas confían en nosotros para sus necesidades de empaque
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#22C55E]/30 hover:shadow-lg opacity-0",
                isVisible && "animate-scale-in opacity-100"
              )}
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1B3A4B]/5 text-[#1B3A4B] transition-all duration-300 group-hover:bg-[#22C55E] group-hover:text-white">
                <industry.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-1 font-semibold text-[#1B3A4B]">{industry.name}</h3>
              <p className="text-sm text-[#22C55E] font-medium">{industry.count} clientes</p>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className={cn(
          "mt-16 rounded-2xl bg-[#1B3A4B] p-8 opacity-0",
          isVisible && "animate-fade-in-up opacity-100 animation-delay-500"
        )}>
          <div className="grid gap-8 text-center md:grid-cols-4">
            {[
              { value: "500+", label: "Clientes Activos" },
              { value: "1M+", label: "Productos Entregados" },
              { value: "98%", label: "Satisfacción" },
              { value: "24h", label: "Tiempo de Respuesta" },
            ].map((stat, index) => (
              <div key={stat.label} className="relative">
                <div className="text-3xl font-bold text-[#22C55E] md:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-white/70">{stat.label}</div>
                {index < 3 && (
                  <div className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-white/10 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
