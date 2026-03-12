"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Teléfono",
    value: "+595 123 456 789",
    href: "tel:+595123456789",
    description: "Lunes a Viernes, 8:00 - 18:00",
  },
  {
    icon: Mail,
    title: "Correo Electrónico",
    value: "info@flexbag.com.py",
    href: "mailto:info@flexbag.com.py",
    description: "Respondemos en 24 horas",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+595 987 654 321",
    href: "https://wa.me/595987654321",
    description: "Respuesta inmediata",
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Contact Methods */}
      <div className="space-y-4">
        {contactMethods.map((method, index) => (
          <Card
            key={method.title}
            className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5"
          >
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg bg-secondary/10 p-3 text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                <method.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{method.title}</h3>
                <a
                  href={method.href}
                  className="text-secondary transition-colors hover:text-secondary/80"
                >
                  {method.value}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  {method.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Address Card */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {/* Map Placeholder */}
          <div className="relative h-48 bg-primary">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <MapPin className="mx-auto mb-2 h-12 w-12" />
                <p className="text-sm">Asunción, Paraguay</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-secondary/20 blur-2xl" />
            <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-secondary/10 blur-xl" />
          </div>
          
          <div className="p-6">
            <div className="mb-4 flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-secondary" />
              <div>
                <h3 className="font-semibold text-foreground">Dirección</h3>
                <p className="text-sm text-muted-foreground">
                  Av. España 1234<br />
                  Barrio Centro<br />
                  Asunción, Paraguay
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-secondary" />
              <div>
                <h3 className="font-semibold text-foreground">Horario de Atención</h3>
                <p className="text-sm text-muted-foreground">
                  Lunes a Viernes: 8:00 - 18:00<br />
                  Sábados: 8:00 - 12:00
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Card */}
      <Card className="border-secondary/30 bg-secondary/5">
        <CardContent className="p-6 text-center">
          <h3 className="mb-2 font-semibold text-foreground">
            ¿Necesitas una Cotización Urgente?
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Llámanos directamente y te atenderemos de inmediato.
          </p>
          <a
            href="tel:+595123456789"
            className="inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 font-medium text-secondary-foreground transition-colors hover:bg-secondary/90"
          >
            <Phone className="h-4 w-4" />
            Llamar Ahora
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
