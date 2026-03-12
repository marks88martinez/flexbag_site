"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { categories, products } from "@/lib/products-data"

export function ProductsPreview() {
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

  // Get one featured product from each category
  const featuredProducts = categories.map(category => {
    const product = products.find(p => p.category === category.id)
    return product
  }).filter(Boolean)

  return (
    <section ref={sectionRef} className="bg-[#f8fafb] py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span 
            className={`mb-4 inline-block border-l-4 border-[#22C55E] bg-[#1B3A4B]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#1B3A4B] transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Nuestros Productos
          </span>
          <h2 
            className={`mb-5 text-balance text-3xl font-bold tracking-tight text-[#1B3A4B] md:text-4xl lg:text-5xl transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Soluciones de Empaque para{' '}
            <span className="text-[#22C55E]">Cada Necesidad</span>
          </h2>
          <p 
            className={`text-pretty text-lg text-[#1B3A4B]/70 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Descubre nuestra amplia gama de productos diseñados para satisfacer las demandas de tu negocio.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href="/catalogo"
              className={`group relative overflow-hidden rounded-2xl bg-[#1B3A4B] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1B3A4B]/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Decorative accent */}
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#22C55E]/20 transition-all duration-300 group-hover:bg-[#22C55E]/30" />
              
              <category.icon className="mb-4 h-12 w-12 text-white transition-transform duration-300 group-hover:scale-110 group-hover:text-[#22C55E]" />
              <h3 className="mb-2 text-xl font-bold text-white">{category.name}</h3>
              <p className="mb-4 text-sm text-white/70">{category.description}</p>
              
              <div className="flex items-center text-sm font-medium text-[#22C55E]">
                {category.subcategories.length} subcategorías
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => {
            if (!product) return null
            const category = categories.find(c => c.id === product.category)
            
            return (
              <Link
                key={product.id}
                href={`/catalogo/${product.slug}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#1B3A4B]/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#22C55E]/10 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                {/* Icon Header */}
                <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-[#1B3A4B] to-[#1B3A4B]/80 transition-all duration-500 group-hover:from-[#22C55E] group-hover:to-[#22C55E]/80">
                  <product.icon className="h-16 w-16 text-white/90 transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/20 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
                    {category?.name}
                  </span>
                </div>
                
                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 font-bold text-[#1B3A4B] transition-colors group-hover:text-[#22C55E]">
                    {product.name}
                  </h3>
                  <p className="mb-4 flex-1 text-sm text-[#1B3A4B]/60 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#22C55E]">
                      Ver detalles
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#22C55E] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* CTA Button */}
        <div 
          className={`mt-16 text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Button
            asChild
            size="lg"
            className="group h-14 px-10 text-base bg-[#1B3A4B] text-white hover:bg-[#22C55E] shadow-lg"
          >
            <Link href="/catalogo">
              Explorar Catálogo Completo
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
