"use client"

import { useState } from "react"
import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { BenefitsSection } from "@/components/landing/benefits-section"
import { PricingSection, type PlanType } from "@/components/landing/pricing-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { FAQSection } from "@/components/landing/faq-section"
import { CheckoutModal } from "@/components/landing/checkout-modal"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null)

  const handleOpenCheckout = (plan?: PlanType) => {
    setSelectedPlan(plan || "intermedio")
    setIsCheckoutOpen(true)
  }

  const handleSelectPlan = (plan: PlanType) => {
    setSelectedPlan(plan)
    setIsCheckoutOpen(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar onOpenCheckout={() => handleOpenCheckout()} />
      
      <HeroSection onOpenCheckout={() => handleOpenCheckout()} />
      
      <BenefitsSection />
      
      <PricingSection onSelectPlan={handleSelectPlan} />
      
      <TestimonialsSection />
      
      <FAQSection />
      
      <Footer />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedPlan={selectedPlan}
      />
    </main>
  )
}
