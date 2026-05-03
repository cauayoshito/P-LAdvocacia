import Brand from "./Brand";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-line py-12">
      <div className="max-w-page mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-[auto_1fr_auto] gap-8 md:gap-12 items-center pb-8 border-b border-line">
          <Brand size="lg" />

          <div className="md:text-center font-mono text-[10px] tracking-[0.2em] uppercase text-ivory-100/45 leading-[1.7]">
            <strong className="text-gold-300 font-medium">{SITE.lawyer}</strong>
            {" · "}
            {SITE.oab}
            <br />
            {SITE.address.line1} · {SITE.address.neighborhood} ·{" "}
            {SITE.address.city}, {SITE.address.state}
          </div>

          <div className="md:text-right font-mono text-[10px] tracking-[0.2em] uppercase text-ivory-100/45 leading-[1.7]">
            {SITE.phones.map((p, i) => (
              <span key={i} className="block">
                {p.display}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-ivory-100/45 leading-[1.6]">
            © {new Date().getFullYear()} {SITE.brand} · Todos os direitos
            reservados
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-ivory-100/45 leading-[1.6] md:text-right">
            Em conformidade com o Código de Ética da OAB · Provimento 205/2021
          </span>
        </div>
      </div>
    </footer>
  );
}
