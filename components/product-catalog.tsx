"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Search, ChevronRight, X } from "lucide-react"
import { categories, products, type Category, type Subcategory } from "@/lib/products-data"
import { cn } from "@/lib/utils"

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const currentCategory = categories.find(c => c.id === activeCategory)
  
  const filteredProducts = products.filter((product) => {
    const matchesCategory = !activeCategory || product.category === activeCategory
    const matchesSubcategory = !activeSubcategory || product.subcategory === activeSubcategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSubcategory && matchesSearch
  })

  const handleCategoryClick = (categoryId: string) => {
    if (activeCategory === categoryId) {
      setActiveCategory(null)
      setActiveSubcategory(null)
    } else {
      setActiveCategory(categoryId)
      setActiveSubcategory(null)
    }
  }

  const handleSubcategoryClick = (subcategoryId: string) => {
    if (activeSubcategory === subcategoryId) {
      setActiveSubcategory(null)
    } else {
      setActiveSubcategory(subcategoryId)
    }
  }

  const clearFilters = () => {
    setActiveCategory(null)
    setActiveSubcategory(null)
    setSearchTerm("")
  }

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className={cn(
          "mb-12 text-center opacity-0",
          isVisible && "animate-fade-in-up opacity-100"
        )}>
          <span className="mb-4 inline-block border-l-4 border-[#22C55E] bg-[#1B3A4B]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#1B3A4B]">
            Catálogo de Productos
          </span>
          <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight text-[#1B3A4B] md:text-4xl lg:text-5xl">
            Soluciones de Empaque Profesionales
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Explora nuestra amplia variedad de bolsas, rótulos, etiquetas y empaques diseñados para potenciar tu marca.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar - Categories */}
          <aside className={cn(
            "w-full shrink-0 lg:w-72 opacity-0",
            isVisible && "animate-slide-in-left opacity-100 animation-delay-200"
          )}>
            <div className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-[#1B3A4B]">Categorías</h2>
              
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id}>
                    {/* Category Button */}
                    <button
                      onClick={() => handleCategoryClick(category.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-4 py-3 text-left transition-all duration-200",
                        activeCategory === category.id
                          ? "bg-[#1B3A4B] text-white"
                          : "bg-muted/50 text-foreground hover:bg-[#22C55E]/10 hover:text-[#1B3A4B]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <category.icon className="h-5 w-5" />
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <ChevronRight className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        activeCategory === category.id && "rotate-90"
                      )} />
                    </button>

                    {/* Subcategories */}
                    {activeCategory === category.id && (
                      <div className="ml-4 mt-2 space-y-1 border-l-2 border-[#22C55E] pl-4">
                        {category.subcategories.map((sub) => (
                          <button
                            key={sub.id}
                            onClick={() => handleSubcategoryClick(sub.id)}
                            className={cn(
                              "block w-full rounded-md px-3 py-2 text-left text-sm transition-all duration-200",
                              activeSubcategory === sub.id
                                ? "bg-[#22C55E] font-medium text-white"
                                : "text-muted-foreground hover:bg-[#22C55E]/10 hover:text-[#1B3A4B]"
                            )}
                          >
                            {sub.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Clear Filters */}
              {(activeCategory || activeSubcategory || searchTerm) && (
                <button
                  onClick={clearFilters}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                  Limpiar filtros
                </button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className={cn(
              "mb-6 opacity-0",
              isVisible && "animate-fade-in-down opacity-100 animation-delay-300"
            )}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:border-[#22C55E] focus:outline-none focus:ring-2 focus:ring-[#22C55E]/20"
                />
              </div>
            </div>

            {/* Active Filters Display */}
            {(activeCategory || activeSubcategory) && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">Filtrando por:</span>
                {activeCategory && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1B3A4B] px-3 py-1 text-sm text-white">
                    {currentCategory?.name}
                  </span>
                )}
                {activeSubcategory && currentCategory && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#22C55E] px-3 py-1 text-sm text-white">
                    {currentCategory.subcategories.find(s => s.id === activeSubcategory)?.name}
                  </span>
                )}
              </div>
            )}

            {/* Products Grid */}
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <Link 
                  key={product.id} 
                  href={`/catalogo/${product.slug}`}
                  className="block"
                >
                  <Card
                    className={cn(
                      "group h-full cursor-pointer overflow-hidden border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#22C55E]/10 opacity-0",
                      isVisible && "animate-scale-in opacity-100"
                    )}
                    style={{ animationDelay: `${400 + index * 50}ms` }}
                  >
                    <CardHeader className="p-0">
                      <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-[#1B3A4B] to-[#1B3A4B]/90 transition-all duration-500 group-hover:from-[#22C55E] group-hover:to-[#22C55E]/80">
                        <product.icon className="h-20 w-20 text-white/90 transition-all duration-300 group-hover:scale-110" />
                        <div className="absolute bottom-3 left-3">
                          <span className="rounded-full bg-white/20 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                            {categories.find(c => c.id === product.category)?.name}
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5">
                      <h3 className="mb-2 text-lg font-bold text-[#1B3A4B] transition-colors group-hover:text-[#22C55E]">
                        {product.name}
                      </h3>
                      <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {product.sizes.slice(0, 2).map((size) => (
                          <span
                            key={size}
                            className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {size}
                          </span>
                        ))}
                        {product.sizes.length > 2 && (
                          <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                            +{product.sizes.length - 2} más
                          </span>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-border p-5 pt-4">
                      <Button
                        className="w-full bg-[#1B3A4B] text-white hover:bg-[#22C55E]"
                      >
                        Ver Detalles
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="py-16 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-[#1B3A4B]">No se encontraron productos</h3>
                <p className="mb-6 text-muted-foreground">
                  Intenta con otros términos de búsqueda o categorías.
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-[#1B3A4B] p-8 text-center md:p-12">
          <h3 className="mb-3 text-2xl font-bold text-white md:text-3xl">
            ¿Necesitas un producto <span className="text-[#22C55E]">personalizado</span>?
          </h3>
          <p className="mb-8 text-white/80">
            Fabricamos soluciones a medida según tus especificaciones exactas.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
          >
            <a href="/contacto">Solicitar Cotización</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
