"use client";

import { motion } from "framer-motion";
import {
  Scale,
  Heart,
  ShieldCheck,
  Landmark,
  BookOpen,
  FileSignature,
  ArrowRight,
} from "lucide-react";

const areas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description:
      "Atuação em obrigações, responsabilidade civil, direitos reais e relações contratuais.",
  },
  {
    icon: Heart,
    title: "Direito de Família",
    description:
      "Orientação em divórcio, guarda, pensão, união estável, inventário e sucessões.",
  },
  {
    icon: ShieldCheck,
    title: "Direito do Consumidor",
    description:
      "Defesa em relações de consumo, contratos abusivos, cobrança indevida e reparação.",
  },
  {
    icon: Landmark,
    title: "Direito Previdenciário",
    description:
      "Análise e acompanhamento de benefícios junto ao INSS: aposentadorias, revisões e auxílios.",
  },
  {
    icon: BookOpen,
    title: "Consultoria Jurídica",
    description:
      "Pareceres técnicos, análise documental e orientação preventiva para pessoas físicas e jurídicas.",
  },
  {
    icon: FileSignature,
    title: "Contratos e Assessoria",
    description:
      "Elaboração, revisão e negociação de contratos com foco em segurança jurídica e clareza.",
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Areas() {
  return (
    <section
      id="areas"
      className="relative bg-ink-950 border-t border-line py-20 lg:py-28"
    >
      <div className="max-w-page mx-auto px-6 lg:px-12 grid lg:grid-cols-[minmax(260px,320px)_1fr] gap-12 lg:gap-18 items-start">

        {/* Coluna lateral */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: easeOut }}
        >
          <span className="mono-label">Áreas de atuação</span>
          <h2
            className="mt-5 font-display font-light leading-[1.15] tracking-[-0.015em] text-ivory-50"
            style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}
          >
            Atendimento técnico em diferentes ramos do Direito.
          </h2>
          <div className="mt-6 h-px w-15 bg-gradient-to-r from-gold-400 to-transparent" style={{ width: "60px" }} />
          <div className="mt-8 flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase text-ivory-100/45">
            <span className="text-gold-400 font-medium">06</span>
            <span>áreas atendidas</span>
          </div>
        </motion.div>

        {/* Grid de cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {areas.map((area, i) => (
            <AreaCard
              key={area.title}
              icon={area.icon}
              title={area.title}
              description={area.description}
              index={i}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function AreaCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: typeof Scale;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.07, ease: easeOut }}
      className="area-card group relative p-7 min-h-[240px] flex flex-col bg-gradient-to-b from-ink-800 to-ink-700 border border-line transition-all duration-700 hover:-translate-y-[3px] hover:border-line-strong hover:shadow-[0_25px_60px_-25px_rgba(201,168,92,0.2)] overflow-hidden"
    >
      {/* Linha dourada no topo (hover) */}
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />

      {/* Ícone */}
      <div className="w-11 h-11 inline-flex items-center justify-center border border-line-strong text-gold-300 mb-6 transition-all duration-500 group-hover:border-gold-400 group-hover:bg-gold-400/5">
        <Icon size={22} strokeWidth={1.4} />
      </div>

      {/* Título */}
      <h3 className="font-display font-normal text-2xl leading-tight tracking-[-0.01em] text-ivory-50">
        {title}
      </h3>

      {/* Descrição */}
      <p className="mt-3.5 flex-1 text-[13.5px] leading-[1.65] text-ivory-100/60">
        {description}
      </p>

      {/* Link */}
      <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.22em] uppercase text-gold-300 group-hover:text-gold-200 group-hover:gap-3 transition-all duration-500">
        Saiba mais
        <ArrowRight size={14} strokeWidth={1.6} />
      </span>
    </motion.article>
  );
}
