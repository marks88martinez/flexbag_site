"use client"

import { CheckCircle, Truck, Award, Clock, Leaf, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: CheckCircle,
    title: "Calidad Garantizada",
    description: "Productos fabricados con los más altos estándares de calidad y materiales premium.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "Cumplimos con los plazos de entrega acordados para mantener tu negocio en movimiento.",
  },
  {
    icon: Award,
    title: "Experiencia",
    description: "Años de experiencia en el mercado nos respaldan como líderes en el sector.",
  },
  {
    icon: Clock,
    title: "Atención Personalizada",
    description: "Nuestro equipo está disponible para atender tus consultas y necesidades.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Comprometidos con el medio ambiente, ofrecemos opciones biodegradables.",
  },
  {
    icon: Users,
    title: "Asesoría Especializada",
    description: "Te ayudamos a encontrar la solución perfecta para tus necesidades de empaque.",
  },
]

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span 
            className={`mb-4 inline-block rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-[#22C55E] transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Por qué elegirnos
          </span>
          <h2 
            className={`mb-5 text-balance text-3xl font-bold tracking-tight text-[#1B3A4B] md:text-4xl lg:text-5xl transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Soluciones de Empaque que{' '}
            <span className="text-[#22C55E]">Marcan la Diferencia</span>
          </h2>
          <p 
            className={`text-pretty text-lg text-[#1B3A4B]/70 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Nos distinguimos por nuestra dedicación a la excelencia y nuestro compromiso con la satisfacción del cliente.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-2xl border border-[#1B3A4B]/10 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#22C55E]/30 hover:shadow-xl hover:shadow-[#22C55E]/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Hover accent line */}
              <div className="absolute left-0 top-0 h-full w-1 bg-[#22C55E] scale-y-0 transition-transform duration-300 origin-bottom group-hover:scale-y-100" />
              
              <div className="relative">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#1B3A4B]/5 text-[#1B3A4B] transition-all duration-300 group-hover:bg-[#22C55E] group-hover:text-white group-hover:scale-110">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#1B3A4B] transition-colors group-hover:text-[#22C55E]">
                  {feature.title}
                </h3>
                <p className="text-[#1B3A4B]/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
