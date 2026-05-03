"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_URL, MAPS_URL, SITE } from "@/lib/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Contato() {
  return (
    <section
      id="contato"
      className="relative bg-gradient-to-b from-ink-900 to-ink-950 border-t border-line py-20 lg:py-28 overflow-hidden"
    >
      {/* Halo dourado superior */}
      <div
        aria-hidden
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,168,92,0.08), transparent 60%)",
        }}
      />

      <div className="relative max-w-page mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_auto_1fr] gap-10 lg:gap-14 items-center">

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: easeOut }}
        >
          <span className="mono-label">Fale conosco</span>
          <h2
            className="mt-5 font-display font-light leading-[1.15] tracking-[-0.015em] text-ivory-50"
            style={{ fontSize: "clamp(1.85rem, 3vw, 2.6rem)" }}
          >
            Precisa de orientação jurídica?
          </h2>
          <p className="mt-5 max-w-md text-[14.5px] leading-[1.75] text-ivory-100/60">
            Entre em contato com o escritório para agendar uma consulta inicial.
            O atendimento é personalizado e conduzido com toda a atenção que o
            seu caso merece.
          </p>
        </motion.div>

        {/* CTA central */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.15, ease: easeOut }}
          className="flex flex-col items-center gap-3"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <MessageCircle size={14} strokeWidth={1.6} />
            <span>Falar no WhatsApp</span>
          </a>
          <span className="font-mono text-[9.5px] tracking-[0.26em] uppercase text-ivory-100/45">
            Atendimento direto
          </span>
        </motion.div>

        {/* Lista de cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.3, ease: easeOut }}
          className="flex flex-col gap-4"
        >
          <ContactItem
            icon={<Phone size={16} strokeWidth={1.5} />}
            label="Telefone"
            href={`tel:${SITE.phones[0].tel}`}
          >
            {SITE.phones.map((p) => p.display).join(" · ")}
          </ContactItem>

          <ContactItem
            icon={<Mail size={16} strokeWidth={1.5} />}
            label="E-mail"
            href={`mailto:${SITE.email}`}
            small
          >
            {SITE.email}
          </ContactItem>

          <ContactItem
            icon={<MapPin size={16} strokeWidth={1.5} />}
            label="Endereço"
            href={MAPS_URL}
            external
            small
          >
            {SITE.address.line1} · {SITE.address.neighborhood} ·{" "}
            {SITE.address.city}, {SITE.address.state}
          </ContactItem>
        </motion.div>

      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  href,
  external = false,
  small = false,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  external?: boolean;
  small?: boolean;
  children: React.ReactNode;
}) {
  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...linkProps}
      className="contato-item flex items-center gap-4 px-5 py-4 bg-ink-800/60 border border-line transition-all duration-500 hover:border-line-strong hover:bg-ink-700/70"
    >
      <span className="flex-shrink-0 w-9 h-9 inline-flex items-center justify-center border border-line-strong text-gold-300">
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-mono text-[9.5px] tracking-[0.26em] uppercase text-ivory-100/45 leading-snug">
          {label}
        </span>
        <span
          className={`block mt-1 text-ivory-50 leading-snug break-words ${
            small
              ? "font-sans font-light text-[13px]"
              : "font-display font-normal text-[1.05rem]"
          }`}
        >
          {children}
        </span>
      </span>
    </a>
  );
}
