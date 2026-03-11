"use client"

import { Button } from "@/components/ui/button"
import { Check, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export type PlanType = "base" | "intermedio" | "premium"

interface Plan {
  id: PlanType
  name: string
  price: number
  originalPrice: number
  popular?: boolean
  features: string[]
  highlight?: string
}

const plans: Plan[] = [
  {
    id: "base",
    name: "Plan Base",
    price: 49900,
    originalPrice: 79900,
    features: [
      "Creación de landing básica",
      "Formulario básico de contacto",
      "Gama de colores adaptada a tu producto",
      "Diseño responsive móvil",
      "Entrega en 3-5 días",
    ],
  },
  {
    id: "intermedio",
    name: "Plan Intermedio",
    price: 100000,
    originalPrice: 150000,
    popular: true,
    features: [
      "Todo lo del Plan Base",
      "Formulario con conexión a WhatsApp",
      "Dominio personalizado (.store)",
      "Diseño premium personalizado",
      "Entrega en 2-4 días",
    ],
    highlight: "El más elegido",
  },
  {
    id: "premium",
    name: "Plan Premium",
    price: 200000,
    originalPrice: 300000,
    features: [
      "Todo lo del Plan Intermedio",
      "Dominio profesional (.com)",
      "Soporte de página por 5 meses",
      "Modificaciones por $15.000/mes",
      "Entrega total de la landing",
      "Prioridad en soporte",
    ],
    highlight: "Más vendido",
  },
]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function PricingSection({ 
  onSelectPlan 
}: { 
  onSelectPlan: (plan: PlanType) => void 
}) {
  return (
    <section id="planes" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Planes y Precios
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Elige el plan perfecto para{" "}
            <span className="text-primary">tu negocio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Planes flexibles diseñados para emprendedores colombianos. Sin costos ocultos.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col p-6 lg:p-8 rounded-2xl border transition-all duration-300",
                plan.popular
                  ? "bg-gradient-to-b from-primary/10 to-card border-primary shadow-lg shadow-primary/10 scale-105 z-10"
                  : "bg-card border-border hover:border-primary/30"
              )}
            >
              {/* Badge */}
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className={cn(
                    "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold",
                    plan.id === "premium" 
                      ? "bg-accent text-accent-foreground" 
                      : "bg-primary text-primary-foreground"
                  )}>
                    {plan.id === "premium" && <Star className="h-3 w-3" />}
                    {plan.highlight}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="font-[var(--font-heading)] text-xl font-bold mb-4 text-foreground">
                {plan.name}
              </h3>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-muted-foreground text-sm line-through">
                    {formatPrice(plan.originalPrice)}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-[var(--font-heading)] text-4xl lg:text-5xl font-bold text-foreground">
                    {formatPrice(plan.price).replace("COP", "").trim()}
                  </span>
                  <span className="text-muted-foreground text-sm">COP</span>
                </div>
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => onSelectPlan(plan.id)}
                className={cn(
                  "w-full font-semibold py-6 rounded-xl transition-all duration-300",
                  plan.popular
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80 text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4" />
                  Elegir {plan.name}
                </span>
              </Button>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-sm">Pago seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm">Entrega rápida</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="text-sm">Soporte confiable</span>
          </div>
        </div>
      </div>
    </section>
  )
}
