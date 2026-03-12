import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/empresa", label: "Empresa" },
  { href: "/contacto", label: "Contacto" },
]

const products = [
  { href: "/catalogo?categoria=bolsas", label: "Bolsas Plásticas" },
  { href: "/catalogo?categoria=rotulos", label: "Rótulos" },
  { href: "/catalogo?categoria=etiquetas", label: "Etiquetas" },
  { href: "/catalogo?categoria=empaques", label: "Empaques Especiales" },
]

const socialLinks = [
  { href: "#", icon: Facebook, label: "Facebook" },
  { href: "#", icon: Instagram, label: "Instagram" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#1B3A4B' }}>
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <div className="bg-white rounded-lg p-3 inline-block">
                <Image
                  src="/images/flexbag-logo.jpeg"
                  alt="FlexBag Logo"
                  width={160}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="mb-6 text-white/70 leading-relaxed">
              Empresa líder en Paraguay especializada en la fabricación de bolsas, rótulos y etiquetas de alta calidad.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white/70 transition-all duration-300 hover:bg-[#22C55E] hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-[#22C55E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Productos
            </h3>
            <ul className="space-y-4">
              {products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-[#22C55E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Contacto
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-white/70">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#22C55E]">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="pt-2">Asunción, Paraguay</span>
              </li>
              <li className="flex items-start gap-4 text-white/70">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#22C55E]">
                  <Phone className="h-5 w-5" />
                </div>
                <a href="tel:+595123456789" className="pt-2 hover:text-[#22C55E] transition-colors">
                  +595 123 456 789
                </a>
              </li>
              <li className="flex items-start gap-4 text-white/70">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#22C55E]">
                  <Mail className="h-5 w-5" />
                </div>
                <a href="mailto:info@flexbag.com.py" className="pt-2 hover:text-[#22C55E] transition-colors">
                  info@flexbag.com.py
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-white/50 md:flex-row md:px-6">
          <p>© {new Date().getFullYear()} FlexBag. Todos los derechos reservados.</p>
          <p>flexbag.com.py</p>
        </div>
      </div>
    </footer>
  )
}
