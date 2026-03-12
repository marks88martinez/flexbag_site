"use client"

import { useEffect, useState } from "react"
import { ArrowUp, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  const openWhatsApp = () => {
    window.open("https://wa.me/595987654321?text=Hola,%20quiero%20información%20sobre%20sus%20productos", "_blank")
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        size="icon"
        className={cn(
          "h-12 w-12 rounded-full bg-[#1B3A4B] text-white shadow-lg transition-all duration-300 hover:bg-[#22C55E] hover:scale-110",
          showScrollTop 
            ? "translate-y-0 opacity-100" 
            : "pointer-events-none translate-y-2 opacity-0"
        )}
        aria-label="Volver arriba"
      >
        <ArrowUp className="h-5 w-5" />
      </Button>

      {/* WhatsApp Button */}
      <Button
        onClick={openWhatsApp}
        size="icon"
        className="h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] animate-pulse-slow"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-6 w-6" fill="currentColor" />
      </Button>
    </div>
  )
}
