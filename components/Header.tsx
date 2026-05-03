"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import Brand from "./Brand";
import { WHATSAPP_URL } from "@/lib/site";

const navItems = [
  { label: "Início", href: "#hero" },
  { label: "Escritório", href: "#sobre" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = navItems.map((i) => i.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-ink-950/85 backdrop-blur-xl border-b border-line py-2"
          : "py-4"
      }`}
    >
      <div className="relative max-w-page mx-auto h-16 px-6 lg:px-12 flex items-center justify-between">
        <a href="#hero" aria-label="P&L Advocacia">
          <Brand size="sm" />
        </a>

        {/* Nav central absoluto */}
        <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative font-sans text-[12.5px] tracking-[0.18em] uppercase py-2 transition-colors duration-500 ${
                  isActive
                    ? "text-gold-300"
                    : "text-ivory-100/70 hover:text-gold-300"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-gold-400" />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA desktop */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex btn-ghost"
        >
          <MessageCircle size={12} strokeWidth={1.6} />
          Solicitar atendimento
        </a>

        {/* Burger mobile */}
        <button
          aria-label="Abrir menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-gold-300"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-500 bg-ink-900/95 backdrop-blur-xl border-t border-line ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <nav className="px-6 py-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-sans text-sm tracking-[0.18em] uppercase text-ivory-100/80 hover:text-gold-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost justify-center mt-2"
          >
            Solicitar atendimento
          </a>
        </nav>
      </div>
    </header>
  );
}
