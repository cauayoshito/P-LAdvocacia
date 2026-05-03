"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="wa-float fixed bottom-6 right-6 z-40 w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-500 hover:scale-105"
      style={{
        background: "linear-gradient(135deg, #9C7A3A, #C9A85C)",
        border: "1px solid #D6B96A",
        boxShadow: "0 14px 36px -8px rgba(201,168,92,0.55)",
      }}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-gold-400/40 animate-ping"
      />
      <MessageCircle
        size={22}
        strokeWidth={1.8}
        className="relative text-ink-950"
      />
    </a>
  );
}
