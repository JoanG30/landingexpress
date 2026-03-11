"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Check, CreditCard, Truck, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import type { PlanType } from "./pricing-section"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  selectedPlan: PlanType | null
}

const planDetails: Record<PlanType, { name: string; price: number; features: string[] }> = {
  base: { 
    name: "Plan Base", 
    price: 49900,
    features: ["1 página landing", "Diseño responsivo", "Formulario de contacto"]
  },
  intermedio: { 
    name: "Plan Intermedio", 
    price: 100000,
    features: ["Todo del Base", "Integración WhatsApp", "Hasta 3 secciones", "Soporte 7 días"]
  },
  premium: { 
    name: "Plan Premium", 
    price: 200000,
    features: ["Todo del Intermedio", "Dominio personalizado", "Secciones ilimitadas", "Soporte prioritario 30 días"]
  },
}

const departamentos = [
  "Amazonas", "Antioquia", "Arauca", "Atlántico", "Bogotá D.C.", "Bolívar", 
  "Boyacá", "Caldas", "Caquetá", "Casanare", "Cauca", "Cesar", "Chocó", 
  "Córdoba", "Cundinamarca", "Guainía", "Guaviare", "Huila", "La Guajira", 
  "Magdalena", "Meta", "Nariño", "Norte de Santander", "Putumayo", "Quindío", 
  "Risaralda", "San Andrés y Providencia", "Santander", "Sucre", "Tolima", 
  "Valle del Cauca", "Vaupés", "Vichada"
]

const tiposVivienda = ["Casa", "Apartamento", "Oficina", "Local comercial", "Otro"]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function CheckoutModal({ isOpen, onClose, selectedPlan }: CheckoutModalProps) {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentPlan, setCurrentPlan] = useState<PlanType | null>(selectedPlan)
  const [formData, setFormData] = useState({
    nombre: "",
    departamento: "",
    ciudad: "",
    barrio: "",
    direccion: "",
    tipoVivienda: "",
    email: "",
    metodoPago: "contraentrega",
  })

  // Sync with parent prop when modal opens with a new selection
  useEffect(() => {
    if (selectedPlan && isOpen) {
      setCurrentPlan(selectedPlan)
    }
  }, [selectedPlan, isOpen])

  const plan = currentPlan ? planDetails[currentPlan] : null

  const handleDirectWhatsApp = () => {
    const message = encodeURIComponent(
      `¡Hola! Me interesa Landing Express 🚀\n\n` +
      `Quisiera más información sobre sus planes de landing pages.\n\n` +
      `¡Gracias!`
    )
    window.open(`https://wa.me/573004739332?text=${message}`, "_blank")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isStep1Valid = formData.nombre.trim().length >= 3 && currentPlan !== null
  const isStep2Valid =
    formData.departamento &&
    formData.ciudad.trim().length >= 2 &&
    formData.barrio.trim().length >= 2 &&
    formData.direccion.trim().length >= 5 &&
    formData.tipoVivienda

  const handleSubmit = () => {
    if (!plan || !currentPlan) return

    setIsSubmitting(true)

    // Build WhatsApp message
    const message = encodeURIComponent(
      `¡Hola! Quiero adquirir el *${plan.name}* 🚀\n\n` +
      `📦 *Producto:* ${plan.name}\n` +
      `💰 *Precio:* ${formatPrice(plan.price)}\n\n` +
      `👤 *Datos del cliente:*\n` +
      `• Nombre: ${formData.nombre}\n` +
      `• Departamento: ${formData.departamento}\n` +
      `• Ciudad: ${formData.ciudad}\n` +
      `• Barrio: ${formData.barrio}\n` +
      `• Dirección: ${formData.direccion}\n` +
      `• Tipo de vivienda: ${formData.tipoVivienda}\n` +
      (formData.email ? `• Email: ${formData.email}\n` : "") +
      `\n💳 *Método de pago:* ${formData.metodoPago === "contraentrega" ? "Contra entrega" : "Pago anticipado (Transferencia/Nequi/Daviplata)"}\n\n` +
      `¡Gracias por elegir Landing Express! 🙌`
    )

    // Redirect to WhatsApp
    setTimeout(() => {
      window.open(`https://wa.me/573004739332?text=${message}`, "_blank")
      setIsSubmitting(false)
      onClose()
      setStep(1)
      setCurrentPlan(null)
      setFormData({
        nombre: "",
        departamento: "",
        ciudad: "",
        barrio: "",
        direccion: "",
        tipoVivienda: "",
        email: "",
        metodoPago: "contraentrega",
      })
    }, 1000)
  }

  const handleClose = () => {
    onClose()
    setStep(1)
    setCurrentPlan(null)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-[var(--font-heading)] text-2xl text-foreground">
            {step === 1 && "Datos personales"}
            {step === 2 && "Dirección de envío"}
            {step === 3 && "Confirmar pedido"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {step === 1 
              ? "Elige tu plan y completa tus datos" 
              : plan && `${plan.name} - ${formatPrice(plan.price)}`
            }
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 my-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  s < step
                    ? "bg-primary text-primary-foreground"
                    : s === step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <Check className="h-4 w-4" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-12 h-0.5 mx-1 transition-colors ${
                    s < step ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Personal Info & Plan Selection */}
        {step === 1 && (
          <div className="space-y-4">
            {/* Plan Selection */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">
                Selecciona tu plan *
              </Label>
              <RadioGroup
                value={currentPlan || ""}
                onValueChange={(value) => setCurrentPlan(value as PlanType)}
                className="space-y-2"
              >
                {(Object.keys(planDetails) as PlanType[]).map((planKey) => {
                  const planInfo = planDetails[planKey]
                  const isPopular = planKey === "intermedio"
                  return (
                    <label
                      key={planKey}
                      htmlFor={`plan-${planKey}`}
                      className={`relative flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        currentPlan === planKey
                          ? "border-primary bg-primary/10 ring-1 ring-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value={planKey} id={`plan-${planKey}`} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-foreground">{planInfo.name}</p>
                          {isPopular && (
                            <span className="px-2 py-0.5 text-xs font-bold bg-accent text-accent-foreground rounded-full">
                              Más vendido
                            </span>
                          )}
                        </div>
                        <p className="text-lg font-bold text-primary mt-1">
                          {formatPrice(planInfo.price)}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {planInfo.features.map((feature, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-center gap-1.5">
                              <Check className="h-3 w-3 text-primary flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </label>
                  )
                })}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-foreground">
                Nombre completo *
              </Label>
              <Input
                id="nombre"
                placeholder="Ej: Juan Carlos Pérez"
                value={formData.nombre}
                onChange={(e) => handleInputChange("nombre", e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                Correo electrónico (opcional)
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <Button
                onClick={() => setStep(2)}
                disabled={!isStep1Valid}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continuar con el pedido
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              
              {/* Direct WhatsApp Button */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">o</span>
                </div>
              </div>
              
              <Button
                type="button"
                variant="outline"
                onClick={handleDirectWhatsApp}
                className="w-full border-green-600 text-green-500 hover:bg-green-600/10 hover:text-green-400"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contactar directo por WhatsApp
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Si tienes dudas o prefieres atención personalizada
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="departamento" className="text-foreground">
                Departamento *
              </Label>
              <Select
                value={formData.departamento}
                onValueChange={(value) => handleInputChange("departamento", value)}
              >
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue placeholder="Selecciona tu departamento" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {departamentos.map((dep) => (
                    <SelectItem key={dep} value={dep} className="text-foreground">
                      {dep}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ciudad" className="text-foreground">
                  Ciudad *
                </Label>
                <Input
                  id="ciudad"
                  placeholder="Ej: Medellín"
                  value={formData.ciudad}
                  onChange={(e) => handleInputChange("ciudad", e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="barrio" className="text-foreground">
                  Barrio *
                </Label>
                <Input
                  id="barrio"
                  placeholder="Ej: El Poblado"
                  value={formData.barrio}
                  onChange={(e) => handleInputChange("barrio", e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="direccion" className="text-foreground">
                Dirección / Nomenclatura *
              </Label>
              <Input
                id="direccion"
                placeholder="Ej: Calle 10 #43-12"
                value={formData.direccion}
                onChange={(e) => handleInputChange("direccion", e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoVivienda" className="text-foreground">
                Tipo de vivienda *
              </Label>
              <Select
                value={formData.tipoVivienda}
                onValueChange={(value) => handleInputChange("tipoVivienda", value)}
              >
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue placeholder="Selecciona el tipo" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {tiposVivienda.map((tipo) => (
                    <SelectItem key={tipo} value={tipo} className="text-foreground">
                      {tipo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 border-border text-foreground"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Atrás
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!isStep2Valid}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continuar
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Payment & Confirmation */}
        {step === 3 && (
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="p-4 rounded-xl bg-muted/50 border border-border space-y-3">
              <h4 className="font-semibold text-foreground">Resumen del pedido</h4>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Producto:</span>
                <span className="text-foreground">{plan?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Nombre:</span>
                <span className="text-foreground">{formData.nombre}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Dirección:</span>
                <span className="text-foreground text-right max-w-[200px]">
                  {formData.direccion}, {formData.barrio}, {formData.ciudad}, {formData.departamento}
                </span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-semibold">
                <span className="text-foreground">Total:</span>
                <span className="text-primary">{plan && formatPrice(plan.price)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <Label className="text-foreground">Método de pago *</Label>
              <RadioGroup
                value={formData.metodoPago}
                onValueChange={(value) => handleInputChange("metodoPago", value)}
                className="space-y-3"
              >
                <label
                  htmlFor="contraentrega"
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    formData.metodoPago === "contraentrega"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="contraentrega" id="contraentrega" />
                  <Truck className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Contra entrega</p>
                    <p className="text-sm text-muted-foreground">Paga cuando recibas tu landing</p>
                  </div>
                </label>
                <label
                  htmlFor="anticipado"
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    formData.metodoPago === "anticipado"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="anticipado" id="anticipado" />
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Pago anticipado</p>
                    <p className="text-sm text-muted-foreground">Transferencia / Nequi / Daviplata</p>
                  </div>
                </label>
              </RadioGroup>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1 border-border text-foreground"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Atrás
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Procesando...
                  </>
                ) : (
                  <>
                    Confirmar pedido
                    <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
