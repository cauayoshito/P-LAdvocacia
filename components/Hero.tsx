"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { WHATSAPP_URL, SITE } from "@/lib/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-ink-950"
    >
      {/* Grid de fundo sutil — lado esquerdo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,92,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,92,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          backgroundPosition: "-1px -1px",
          WebkitMaskImage:
            "radial-gradient(ellipse 55% 80% at 10% 50%, black, transparent 75%)",
          maskImage:
            "radial-gradient(ellipse 55% 80% at 10% 50%, black, transparent 75%)",
        }}
      />

      {/* Halo de luz dourada no topo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 30% 0%, rgba(201,168,92,0.07), transparent 70%)",
        }}
      />

      {/* ── IMAGEM DO ADVOGADO ─────────────────────────────────────────── */}
      {/* Mobile: fundo completo | Desktop: coluna direita a partir de ~43% */}
      <div
        className="absolute inset-0 lg:left-[43%] z-[2]"
        aria-hidden
      >
        <Image
          src="/images/lawyer-hero.png"
          alt=""
          fill
          priority
          className="object-cover object-top lg:object-[center_top]"
          sizes="(max-width: 1024px) 100vw, 57vw"
        />

        {/* Desktop: gradiente da esquerda (escuro) para direita (imagem visível) */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(to right, #080809 0%, rgba(8,8,9,0.88) 18%, rgba(8,8,9,0.52) 45%, rgba(8,8,9,0.10) 78%, rgba(8,8,9,0.22) 100%)",
          }}
        />

        {/* Overlay cinematic: dourado no topo, escuro no rodapé */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(201,168,92,0.05) 0%, transparent 40%, rgba(0,0,0,0.40) 100%)",
          }}
        />

        {/* Vinheta lateral direita e borda inferior — desktop */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            boxShadow:
              "inset -50px 0 100px rgba(8,8,9,0.35), inset 0 -70px 110px rgba(0,0,0,0.50)",
          }}
        />

        {/* Mobile: overlay escuro forte para legibilidade do texto */}
        <div className="absolute inset-0 bg-ink-950/90 lg:hidden" />
      </div>

      {/* ── CONTEÚDO ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-page mx-auto px-6 lg:px-12 min-h-screen flex flex-col justify-center">
        <div className="w-full lg:max-w-[50%] xl:max-w-[46%] pt-28 pb-16 lg:pt-0 lg:pb-0">

          {/* Label de posicionamento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: easeOut }}
            className="inline-flex items-center gap-3.5 mb-7"
          >
            <span className="w-10 h-px bg-gradient-to-r from-gold-400 to-transparent" />
            <span className="mono-label">
              Ética · Técnica · Responsabilidade
            </span>
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: easeOut }}
            className="font-display font-light leading-[1.04] tracking-[-0.025em] text-ivory-50"
            style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.6rem)" }}
          >
            Advocacia e consultoria jurídica com{" "}
            <span className="italic font-normal text-gold-shine">
              seriedade
            </span>{" "}
            e{" "}
            <span className="italic font-normal text-gold-shine">
              clareza
            </span>
            .
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.45, ease: easeOut }}
            className="mt-8 max-w-lg text-base leading-[1.75] text-ivory-100/60"
          >
            Atendimento personalizado e orientação técnica em diferentes áreas
            do Direito. Um escritório dedicado à segurança jurídica e à
            tranquilidade dos seus clientes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.65, ease: easeOut }}
            className="mt-10 flex flex-col sm:flex-row flex-wrap gap-3.5"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold group w-full sm:w-auto justify-center"
            >
              <span>Solicitar atendimento</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
            <a href="#areas" className="btn btn-outline w-full sm:w-auto justify-center">
              <span>Conhecer áreas de atuação</span>
            </a>
          </motion.div>

          {/* Linha decorativa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.85, ease: easeOut }}
            className="mt-12 flex items-center gap-2"
          >
            <span className="w-10 h-[2px] bg-gold-400" />
            <span className="w-6 h-[2px] bg-gold-400/20" />
            <span className="w-6 h-[2px] bg-gold-400/20" />
            <span className="w-6 h-[2px] bg-gold-400/20" />
          </motion.div>
        </div>
      </div>

      {/* Stamp OAB — canto inferior direito no desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1, ease: easeOut }}
        className="absolute bottom-8 right-8 z-20 hidden lg:block px-3.5 py-2 border border-gold-400/45 bg-ink-950/70 backdrop-blur-sm"
      >
        <div className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-gold-300 leading-[1.6]">
          OAB / BA
          <br />
          <strong className="font-medium text-gold-200">
            {SITE.oabShort}
          </strong>
        </div>
      </motion.div>

      {/* Cantos ornamentais — desktop, canto superior e inferior direito */}
      <span
        aria-hidden
        className="absolute top-5 right-5 w-[20px] h-[20px] border-t border-r border-gold-400/35 z-20 hidden lg:block"
      />
      <span
        aria-hidden
        className="absolute bottom-5 right-5 w-[20px] h-[20px] border-b border-r border-gold-400/35 z-20 hidden lg:block"
      />
    </section>
  );
}
