import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/product-catalog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Catálogo de Productos | FlexBag",
  description: "Explora nuestra amplia gama de bolsas, rótulos y etiquetas de alta calidad.",
}

export default function CatalogoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  )
}
