"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp group link
    const whatsappUrl = "https://wa.me/212656736320"
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 z-50 rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg"
      size="icon"
      aria-label="تواصل عبر الواتساب"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  )
}
