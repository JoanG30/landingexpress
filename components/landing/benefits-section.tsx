"use client"

import { 
  Palette, 
  MousePointerClick, 
  MessageCircle, 
  Globe, 
  HeadphonesIcon, 
  Rocket 
} from "lucide-react"

const benefits = [
  {
    icon: Palette,
    title: "Diseño profesional",
    description: "Páginas adaptadas a tu producto con colores llamativos y modernos que capturan la atención.",
  },
  {
    icon: MousePointerClick,
    title: "Formularios que convierten",
    description: "Transforma visitantes en clientes potenciales con formularios optimizados para la conversión.",
  },
  {
    icon: MessageCircle,
    title: "Conexión directa con WhatsApp",
    description: "Recibe consultas y pedidos directamente en tu WhatsApp para cerrar ventas al instante.",
  },
  {
    icon: Globe,
    title: "Dominios personalizados",
    description: "Obtén tu propio dominio .store o .com para proyectar una imagen profesional.",
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte técnico confiable",
    description: "Estamos contigo en cada paso. Respuestas rápidas y soluciones efectivas.",
  },
  {
    icon: Rocket,
    title: "Entrega rápida y segura",
    description: "Tu landing lista en tiempo récord sin comprometer la calidad del diseño.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Interés
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Todo lo que necesitas para{" "}
            <span className="text-primary">vender más</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Cada detalle diseñado para maximizar tus conversiones y hacer crecer tu negocio
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <benefit.icon className="h-6 w-6" />
              </div>
              <h3 className="font-[var(--font-heading)] text-xl font-semibold mb-2 text-foreground">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
