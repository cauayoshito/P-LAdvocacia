"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative bg-gradient-to-b from-ink-950 to-ink-900 border-t border-line py-20 lg:py-28"
    >
      <div className="max-w-page mx-auto px-6 lg:px-12 grid lg:grid-cols-[minmax(280px,380px)_1fr] gap-12 lg:gap-18 items-start">

        {/* Coluna texto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: easeOut }}
        >
          <span className="mono-label">Sobre o escritório</span>
          <h2
            className="mt-5 font-display font-light leading-[1.15] tracking-[-0.015em] text-ivory-50"
            style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}
          >
            Compromisso com pessoas. Cuidado em cada caso.
          </h2>
          <div className="mt-6 h-px bg-gradient-to-r from-gold-400 to-transparent" style={{ width: "60px" }} />

          <p className="mt-7 text-[14.5px] leading-[1.85] text-ivory-100/60">
            O P&amp;L Advocacia e Consultoria Jurídica é um escritório dedicado a
            oferecer assessoria jurídica técnica e responsável, com atendimento
            humanizado e atenção aos detalhes de cada caso.
          </p>
          <p className="mt-7 text-[14.5px] leading-[1.85] text-ivory-100/60">
            Nosso trabalho é guiado por três pilares: ética, comunicação clara e
            conhecimento técnico. O escritório mantém contato próximo com cada
            cliente, do primeiro atendimento ao desfecho da causa.
          </p>

          <a href="#contato" className="btn-ghost mt-8 inline-flex">
            Falar com o escritório
            <ArrowRight size={14} strokeWidth={1.6} />
          </a>
        </motion.div>

        {/* Cards profissionais */}
        <div className="grid md:grid-cols-2 gap-5">
          <ProfileCard
            monogram="P"
            role="Advogada · Sócia Titular"
            name={SITE.lawyer}
            credential={SITE.oab}
            description="Atendimento consultivo e contencioso. Atenção dedicada a cada caso, com orientação técnica clara e comprometimento com o resultado."
            delay={0.1}
          />
          <ProfileCard
            monogram="L"
            role="Estagiária de Direito"
            name={SITE.intern}
            credential="Acadêmica de Direito"
            description="Apoio à equipe nas atividades jurídicas, com participação em pesquisa, redação técnica e acompanhamento processual."
            delay={0.25}
          />
        </div>

      </div>
    </section>
  );
}

function ProfileCard({
  monogram,
  role,
  name,
  credential,
  description,
  delay,
}: {
  monogram: string;
  role: string;
  name: string;
  credential: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: easeOut }}
      className="profile-card relative p-9 bg-gradient-to-b from-ink-800 to-ink-700 border border-line overflow-hidden transition-colors duration-500 hover:border-line-strong"
    >
      {/* Glow no canto */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-3/5 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(201,168,92,0.08), transparent 70%)",
        }}
      />

      {/* Monograma */}
      <div className="relative z-10 w-[88px] h-[88px] rounded-full border border-line-strong bg-ink-600 flex items-center justify-center mb-6"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(201,168,92,0.12), transparent 70%), #1C1C22",
        }}
      >
        <span aria-hidden className="absolute -inset-1 rounded-full border border-gold-400/15 pointer-events-none" />
        <span className="font-display italic font-normal text-[2.4rem] leading-none tracking-[-0.04em] text-gold-shine">
          {monogram}
        </span>
      </div>

      <span className="relative z-10 font-mono text-[9.5px] tracking-[0.26em] uppercase text-gold-400">
        {role}
      </span>
      <h3 className="relative z-10 mt-2 font-display font-normal text-2xl leading-tight text-ivory-50">
        {name}
      </h3>

      <div className="relative z-10 mt-4 mb-5 flex items-center gap-3">
        <span className="h-px w-6 bg-gold-400" />
        <span className="font-mono text-[11px] tracking-[0.16em] text-gold-300">
          {credential}
        </span>
      </div>

      <p className="relative z-10 text-[13.5px] leading-[1.7] text-ivory-100/60">
        {description}
      </p>
    </motion.article>
  );
}
