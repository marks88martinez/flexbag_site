"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowLeft, 
  Check, 
  ChevronRight, 
  Play, 
  Package,
  Phone,
  FileText,
  X,
  Tag,
  Layers,
  ShoppingBag,
  Recycle,
  Shield,
  Droplets,
  Sparkles,
  QrCode,
  Lock,
  Box,
  Gift,
  Factory,
  UtensilsCrossed,
} from "lucide-react"
import { type SerializableProduct, categories, products } from "@/lib/products-data"
import { cn } from "@/lib/utils"

// Icon mapping
const iconMap = {
  Package,
  Tag,
  Layers,
  ShoppingBag,
  Recycle,
  Shield,
  Droplets,
  Sparkles,
  QrCode,
  Lock,
  Box,
  Gift,
  Factory,
  UtensilsCrossed,
}

interface ProductDetailProps {
  product: SerializableProduct
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const category = categories.find(c => c.id === product.category)
  const subcategory = category?.subcategories.find(s => s.id === product.subcategory)
  
  // Get the icon component from the map
  const IconComponent = iconMap[product.iconName as keyof typeof iconMap] || Package
  
  // Related products (same category, different product)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Breadcrumb */}
          <nav className={cn(
            "mb-8 flex items-center gap-2 text-sm opacity-0",
            isVisible && "animate-fade-in-down opacity-100"
          )}>
            <Link href="/catalogo" className="text-muted-foreground hover:text-[#22C55E]">
              Catálogo
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <Link href="/catalogo" className="text-muted-foreground hover:text-[#22C55E]">
              {category?.name}
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-[#1B3A4B]">{product.name}</span>
          </nav>

          {/* Back Button */}
          <Link
            href="/catalogo"
            className={cn(
              "mb-8 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-[#22C55E] opacity-0",
              isVisible && "animate-fade-in-down opacity-100 animation-delay-100"
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al catálogo
          </Link>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column - Visual */}
            <div className={cn(
              "opacity-0",
              isVisible && "animate-slide-in-left opacity-100 animation-delay-200"
            )}>
              {/* Main Visual / Video Preview */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B3A4B] to-[#1B3A4B]/90">
                <div className="flex aspect-square items-center justify-center p-8">
                  <IconComponent className="h-40 w-40 text-white/90 md:h-56 md:w-56" />
                </div>
                
                {/* Play Video Button */}
                {product.videoUrl && (
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 hover:opacity-100"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg transition-transform hover:scale-110">
                      <Play className="h-8 w-8 ml-1" fill="currentColor" />
                    </div>
                  </button>
                )}

                {/* Category Badge */}
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-[#22C55E] px-4 py-1.5 text-sm font-semibold text-white">
                    {category?.name}
                  </span>
                </div>

                {/* Subcategory Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-sm text-white backdrop-blur-sm">
                    {subcategory?.name}
                  </span>
                </div>
              </div>

              {/* Video Button Mobile */}
              {product.videoUrl && (
                <Button
                  onClick={() => setShowVideo(true)}
                  className="mt-4 w-full bg-[#1B3A4B] text-white hover:bg-[#22C55E] lg:hidden"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Ver Video del Producto
                </Button>
              )}
            </div>

            {/* Right Column - Details */}
            <div className={cn(
              "opacity-0",
              isVisible && "animate-slide-in-right opacity-100 animation-delay-300"
            )}>
              <h1 className="mb-4 text-3xl font-bold text-[#1B3A4B] md:text-4xl">
                {product.name}
              </h1>
              
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                {product.longDescription}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="mb-4 text-lg font-bold text-[#1B3A4B]">Características</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="mb-4 text-lg font-bold text-[#1B3A4B]">Tamaños Disponibles</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size, index) => (
                    <span
                      key={index}
                      className="rounded-lg border border-[#1B3A4B]/20 bg-[#1B3A4B]/5 px-4 py-2 text-sm font-medium text-[#1B3A4B]"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specifications */}
              <div className="mb-8">
                <h3 className="mb-4 text-lg font-bold text-[#1B3A4B]">Especificaciones Técnicas</h3>
                <div className="overflow-hidden rounded-xl border border-border">
                  {product.specifications.map((spec, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex items-center justify-between px-4 py-3",
                        index % 2 === 0 ? "bg-muted/30" : "bg-white"
                      )}
                    >
                      <span className="font-medium text-muted-foreground">{spec.label}</span>
                      <span className="text-right text-[#1B3A4B]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="mb-8">
                <h3 className="mb-4 text-lg font-bold text-[#1B3A4B]">Aplicaciones</h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-[#22C55E]/10 px-4 py-1.5 text-sm font-medium text-[#22C55E]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="mb-8 rounded-xl border-l-4 border-[#22C55E] bg-[#22C55E]/5 p-4">
                <p className="text-sm font-medium text-muted-foreground">Material</p>
                <p className="text-lg font-semibold text-[#1B3A4B]">{product.material}</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                >
                  <Link href="/contacto">
                    <Phone className="mr-2 h-4 w-4" />
                    Solicitar Cotización
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="flex-1 border-[#1B3A4B] text-[#1B3A4B] hover:bg-[#1B3A4B] hover:text-white"
                >
                  <Link href="/contacto">
                    <FileText className="mr-2 h-4 w-4" />
                    Solicitar Muestra
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className={cn(
              "mt-20 opacity-0",
              isVisible && "animate-fade-in-up opacity-100 animation-delay-500"
            )}>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B3A4B]">Productos Relacionados</h2>
                <Link
                  href="/catalogo"
                  className="flex items-center gap-1 text-sm font-medium text-[#22C55E] hover:underline"
                >
                  Ver todos
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((relatedProduct) => {
                  const RelatedIcon = iconMap[relatedProduct.iconName as keyof typeof iconMap] || Package
                  return (
                    <Link key={relatedProduct.id} href={`/catalogo/${relatedProduct.slug}`}>
                      <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#22C55E]/10">
                        <CardContent className="p-0">
                          <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#1B3A4B] to-[#1B3A4B]/90 transition-all duration-300 group-hover:from-[#22C55E] group-hover:to-[#22C55E]/80">
                            <RelatedIcon className="h-16 w-16 text-white/90" />
                          </div>
                          <div className="p-4">
                            <h3 className="mb-1 font-bold text-[#1B3A4B] transition-colors group-hover:text-[#22C55E]">
                              {relatedProduct.name}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {relatedProduct.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {showVideo && product.videoUrl && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowVideo(false)}
        >
          <div 
            className="relative w-full max-w-4xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -right-4 -top-12 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1B3A4B] transition-colors hover:bg-[#22C55E] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Video Container */}
            <div className="aspect-video overflow-hidden rounded-2xl bg-[#1B3A4B]">
              <iframe
                src={product.videoUrl}
                title={`Video de ${product.name}`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Product Title */}
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-white">{product.name}</h3>
              <p className="text-white/70">{category?.name} - {subcategory?.name}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
