"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Cuánto tarda la entrega?",
    answer:
      "El tiempo de entrega varía según el plan elegido. El Plan Base se entrega en 3-5 días hábiles, el Plan Intermedio en 2-4 días, y el Plan Premium tiene prioridad con entregas más rápidas. Nos comprometemos a cumplir con los tiempos establecidos.",
  },
  {
    question: "¿Puedo personalizar los colores?",
    answer:
      "¡Por supuesto! Todos nuestros planes incluyen personalización de colores adaptada a tu marca y producto. Trabajamos contigo para crear una paleta que refleje la identidad de tu negocio y atraiga a tu audiencia objetivo.",
  },
  {
    question: "¿Qué pasa si necesito cambios después?",
    answer:
      "Con el Plan Premium, tienes soporte por 5 meses con modificaciones disponibles por $15.000 COP mensuales. Para los otros planes, ofrecemos servicios de actualización con costos accesibles. Siempre estamos disponibles para ayudarte a mejorar tu página.",
  },
  {
    question: "¿Cómo funciona el soporte mensual?",
    answer:
      "El soporte mensual del Plan Premium incluye asistencia técnica, actualizaciones menores de contenido, monitoreo del funcionamiento de la página y respuesta prioritaria a cualquier problema. Las modificaciones tienen un costo adicional de $15.000 COP por mes.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos pago contra entrega y pagos anticipados mediante transferencia bancaria, Nequi o Daviplata. El pago anticipado te permite comenzar el proyecto de inmediato.",
  },
  {
    question: "¿El dominio está incluido?",
    answer:
      "El dominio está incluido en el Plan Intermedio (extensión .store) y el Plan Premium (extensión .com). El Plan Base no incluye dominio, pero puedes adquirirlo como servicio adicional.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            ¿Tienes <span className="text-primary">dudas</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Aquí respondemos las preguntas más comunes sobre nuestros servicios
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            ¿No encontraste lo que buscabas?
          </p>
          <a
            href="https://wa.me/573004739332?text=Hola,%20tengo%20una%20pregunta%20sobre%20Landing%20Express"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
