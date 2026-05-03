"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    num: "01 / Princípios",
    title: "Atendimento humanizado",
    description:
      "Cada cliente é recebido com escuta atenta e respeito ao contexto particular de sua demanda.",
  },
  {
    num: "02 / Princípios",
    title: "Comunicação clara",
    description:
      "Linguagem acessível em todas as etapas, sem jargões desnecessários e com transparência.",
  },
  {
    num: "03 / Princípios",
    title: "Acompanhamento próximo",
    description:
      "Atualizações regulares e canal direto com o escritório, do início ao desfecho do caso.",
  },
  {
    num: "04 / Princípios",
    title: "Segurança jurídica",
    description:
      "Trabalho técnico, bem fundamentado e ético. Bases sólidas para cada causa atendida.",
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Pillars() {
  return (
    <section className="bg-ink-950 border-t border-line py-16 lg:py-20">
      <div className="max-w-page mx-auto px-6 lg:px-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: easeOut }}
            className="pillar py-6"
          >
            <span className="font-mono text-[10px] tracking-[0.24em] text-gold-400">
              {p.num}
            </span>
            <h4 className="mt-3.5 font-display font-normal text-[1.35rem] leading-snug text-ivory-50">
              {p.title}
            </h4>
            <p className="mt-3.5 text-[13px] leading-[1.7] text-ivory-100/60">
              {p.description}
            </p>
            <div className="mt-5 h-px w-8 bg-gold-400" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
