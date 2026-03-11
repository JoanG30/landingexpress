"use client"

import { Star, Users, TrendingUp, ThumbsUp } from "lucide-react"

const testimonials = [
  {
    quote: "Gracias a Landing Express, mis ventas aumentaron un 40% en el primer mes.",
    author: "Juan P.",
    role: "Emprendedor",
    rating: 5,
  },
  {
    quote: "La integración con WhatsApp me permitió cerrar clientes en minutos.",
    author: "Laura G.",
    role: "Diseñadora",
    rating: 5,
  },
  {
    quote: "El soporte mensual me da tranquilidad, siempre responden rápido.",
    author: "Andrés R.",
    role: "Consultor",
    rating: 5,
  },
  {
    quote: "Por fin tengo una página profesional sin gastar una fortuna.",
    author: "Camila S.",
    role: "Tienda Online",
    rating: 5,
  },
]

const stats = [
  { icon: Users, value: "+500", label: "Clientes" },
  { icon: Star, value: "4.9/5", label: "Rating" },
  { icon: ThumbsUp, value: "97%", label: "Recomendación" },
]

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-20 md:py-32 relative overflow-hidden bg-card/30">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Deseo
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Lo que dicen nuestros{" "}
            <span className="text-primary">clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Más de 500 emprendedores colombianos confían en nosotros
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-[var(--font-heading)] text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-foreground mb-4 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Checklist */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h3 className="font-[var(--font-heading)] text-xl font-bold text-center mb-8 text-foreground">
            Características incluidas en todos los planes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Planes flexibles según tu necesidad",
              "Colores llamativos y modernos",
              "Integración con WhatsApp",
              "Dominios incluidos",
              "Soporte técnico mensual",
              "Diseño 100% responsive",
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
                <div className="shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-3 h-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
