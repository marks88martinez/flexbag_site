"use client"

const timeline = [
  {
    year: "2008",
    title: "Fundación",
    description: "FlexBag nace con la visión de revolucionar la industria del empaque en Paraguay.",
  },
  {
    year: "2012",
    title: "Primera Expansión",
    description: "Ampliamos nuestras instalaciones y adquirimos maquinaria de última generación.",
  },
  {
    year: "2016",
    title: "Línea Ecológica",
    description: "Lanzamos nuestra primera línea de productos biodegradables y ecológicos.",
  },
  {
    year: "2020",
    title: "Certificación ISO",
    description: "Obtenemos la certificación ISO 9001 por nuestros altos estándares de calidad.",
  },
  {
    year: "2024",
    title: "Liderazgo Regional",
    description: "Nos consolidamos como líderes en el mercado paraguayo de empaques.",
  },
]

export function AboutTimeline() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
            Nuestra Historia
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Un Recorrido de Crecimiento
          </h2>
          <p className="text-pretty text-muted-foreground">
            Desde nuestros inicios hasta convertirnos en líderes del mercado, cada paso ha sido impulsado por nuestra pasión y compromiso.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-px" />

          {timeline.map((item, index) => (
            <div
              key={item.year}
              className={`relative mb-8 flex last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-4 border-secondary bg-card md:left-1/2" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                <div className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5">
                  <span className="mb-2 inline-block rounded-full bg-secondary/10 px-3 py-1 text-sm font-bold text-secondary">
                    {item.year}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
