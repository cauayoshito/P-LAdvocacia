# P&L Advocacia e Consultoria Jurídica

Landing page institucional do escritório P&L Advocacia, construída em **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + lucide-react**.

Estética: hero cinematográfico em duas colunas (texto + balança da justiça em SVG dourado), cards horizontais de áreas de atuação, sobre em grid lateral, contato em três colunas. Paleta preto/grafite/dourado/marfim.

---

## ▸ Como rodar

```bash
npm install
npm run dev          # http://localhost:3000

npm run build        # build de produção
npm run start
```

---

## ▸ Estrutura

```
pl-advocacia/
├── app/
│   ├── globals.css          ← tokens, botões, animações, @media print
│   ├── layout.tsx           ← fontes (Cormorant + Inter + JetBrains Mono) e metadata
│   └── page.tsx             ← composição da página
├── components/
│   ├── Brand.tsx            ← marca textual P&L
│   ├── Header.tsx           ← nav fixa, link ativo, menu mobile
│   ├── Hero.tsx             ← duas colunas + balança + marca d'água + stamp OAB
│   ├── ScaleSVG.tsx         ← SVG dourado da balança da justiça sobre livros
│   ├── Areas.tsx            ← coluna lateral + grid de 6 cards
│   ├── Sobre.tsx            ← texto + 2 cards de profissionais com monogramas
│   ├── Pillars.tsx          ← 4 diferenciais minimalistas em linha
│   ├── Contato.tsx          ← texto + CTA central + 3 cards de contato
│   ├── Footer.tsx           ← horizontal (brand + dados + telefones)
│   └── WhatsAppFloat.tsx    ← botão flutuante com pulso dourado
├── lib/
│   └── site.ts              ← TODAS as constantes do site (alterar aqui propaga)
├── tailwind.config.ts       ← paleta ink/gold/ivory + animações
├── next.config.mjs
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## ▸ Onde editar

### Dados do escritório (telefone, e-mail, endereço, OAB, WhatsApp)

**Tudo está centralizado em `lib/site.ts`.** Alterar uma vez ali já propaga para o Header, Hero, Sobre, Contato, Footer e WhatsApp Float.

```ts
export const SITE = {
  lawyer: "Dra. Paula Botelho de Moraes",
  oab: "OAB / BA  79.655",
  phones: [
    { display: "(73) 99191-1132", tel: "+5573991911132" },
    { display: "(71) 99257-6697", tel: "+5571992576697" },
  ],
  email: "advocaciaeconsultoriajuridica2026@gmail.com",
  address: {
    line1: "Rua 02, nº 33 · Térreo",
    neighborhood: "Jardim Primavera",
    city: "Itabuna",
    state: "BA",
  },
  whatsappMessage: "Olá, gostaria de solicitar um atendimento com o escritório P&L Advocacia.",
};
```

### Áreas de atuação

Em `components/Areas.tsx`, no array `areas` (topo do arquivo). Para adicionar/remover: edite o array — o grid já se adapta. Para trocar ícones, importe outros do `lucide-react`.

### Diferenciais

Em `components/Pillars.tsx`, array `pillars`.

### Textos institucionais

- **Hero:** título e subtítulo em `components/Hero.tsx`
- **Sobre:** parágrafos em `components/Sobre.tsx`
- **Contato:** chamada em `components/Contato.tsx`

### Cores

A paleta está em `tailwind.config.ts` na chave `theme.extend.colors`:

- `ink-950` … `ink-600` → preto/grafite/surfaces
- `gold-100` … `gold-700` → dourado metálico (principal: `gold-400` = `#C9A85C`)
- `ivory-50` / `ivory-100` → off-white / marfim

### Tipografia

Em `app/layout.tsx`: Cormorant Garamond (display serif), Inter (corpo), JetBrains Mono (labels mono). Para trocar fontes, ajuste os imports.

---

## ▸ Conformidade ética (OAB)

A comunicação foi cuidadosamente redigida em **conformidade com o Código de Ética da OAB e o Provimento 205/2021**:

- Sem promessa de resultado
- Sem comparativos com concorrentes
- Sem captação de clientela
- CTAs orientados a "Solicitar atendimento" / "Agendar consulta" / "Falar com o escritório"

---

## ▸ Detalhes de design

- **Hero em 2 colunas** com balança SVG dourada à direita, marca d'água "P&L" gigante atrás, stamp OAB no canto, cantos ornamentais, indicadores decorativos no rodapé
- **Áreas** em layout assimétrico: coluna lateral fixa com título/contador + grid de 4 colunas no desktop
- **Sobre** em grid: texto à esquerda, cards de profissionais à direita com **monogramas em itálico dourado** (P/L) — placeholder elegante para fotos reais quando disponíveis
- **Bordas finas douradas** (`border-line` = rgba(201,168,92,0.18)) em todos os cards
- **Reveal-on-scroll** via Framer Motion (`whileInView`)
- **Animações cinematográficas** no Hero (fade-in escalonado)
- **PDF-ready:** `@media print` força fundos escuros, cores de texto claras, oculta WhatsApp float, evita corte de cards

---

## ▸ Responsividade

Mobile-first. Breakpoints `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px). Hero colapsa em 1 coluna; áreas viram 2 colunas; sobre vira pilha; contato vira pilha; footer vira pilha.

---

## ▸ Substituindo monogramas por fotos reais

Quando houver fotos profissionais da Dra. Paula e da Lara, edite `components/Sobre.tsx`. No componente `ProfileCard`, substitua o bloco do monograma por:

```tsx
import Image from "next/image";

<Image
  src="/team/paula.jpg"
  alt="Dra. Paula Botelho de Moraes"
  width={88}
  height={88}
  className="rounded-full border border-line-strong"
/>
```

E coloque os arquivos em `public/team/`.
