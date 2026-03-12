"use client"

import { Heart, Target, Lightbulb, Shield, Users, Leaf } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Pasión",
    description: "Amamos lo que hacemos y eso se refleja en cada producto que fabricamos.",
  },
  {
    icon: Target,
    title: "Compromiso",
    description: "Nos comprometemos con la calidad y la satisfacción total de nuestros clientes.",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Buscamos constantemente nuevas soluciones y tecnologías para mejorar nuestros productos.",
  },
  {
    icon: Shield,
    title: "Integridad",
    description: "Actuamos con honestidad y transparencia en todas nuestras relaciones comerciales.",
  },
  {
    icon: Users,
    title: "Trabajo en Equipo",
    description: "Creemos en el poder de la colaboración para alcanzar resultados excepcionales.",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad",
    description: "Nos preocupamos por el medio ambiente y ofrecemos alternativas ecológicas.",
  },
]

export function AboutValues() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
            Nuestros Valores
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Los Principios que nos Guían
          </h2>
          <p className="text-pretty text-muted-foreground">
            Estos valores fundamentales definen nuestra cultura empresarial y guían cada decisión que tomamos.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-secondary/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              
              <div className="relative">
                <div className="mb-4 inline-flex rounded-lg bg-secondary/10 p-3 text-secondary transition-all duration-300 group-hover:scale-110 group-hover:bg-secondary group-hover:text-secondary-foreground">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
