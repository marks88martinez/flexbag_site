"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/empresa", label: "Empresa" },
  { href: "/contacto", label: "Contacto" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 shadow-lg shadow-black/5 backdrop-blur-md border-b border-border' 
          : 'bg-white border-b border-border'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/flexbag-logo.jpeg"
            alt="FlexBag Logo"
            width={180}
            height={54}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-[#1B3A4B] uppercase transition-colors hover:text-[#22C55E] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#22C55E] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a 
            href="tel:+595123456789" 
            className="text-sm font-medium text-[#1B3A4B] hover:text-[#22C55E] transition-colors"
          >
            +595 123 456 789
          </a>
          <Button 
            asChild 
            className="h-11 px-6 bg-[#22C55E] text-white hover:bg-[#22C55E]/90 shadow-md shadow-[#22C55E]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#22C55E]/30"
          >
            <Link href="/contacto">Cotizar</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="animate-in slide-in-from-top-2 border-t border-border bg-white lg:hidden">
          <nav className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#1B3A4B] uppercase tracking-wide transition-colors hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-border pt-4">
              <a 
                href="tel:+595123456789" 
                className="block px-4 py-2 text-sm font-medium text-[#1B3A4B]"
              >
                +595 123 456 789
              </a>
              <Button 
                asChild 
                className="mt-2 w-full bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
              >
                <Link href="/contacto">Solicitar Cotización</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
