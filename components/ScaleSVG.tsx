/**
 * Balança da justiça em SVG inline.
 * Renderizada como gráfico vetorial dourado sobre stack de livros,
 * com halo dourado de fundo. Usada no Hero.
 */
export default function ScaleSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <linearGradient id="goldVert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4E9C4" />
          <stop offset="40%" stopColor="#C9A85C" />
          <stop offset="100%" stopColor="#7A5E2C" />
        </linearGradient>
        <linearGradient id="goldHorz" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7A5E2C" />
          <stop offset="50%" stopColor="#F4E9C4" />
          <stop offset="100%" stopColor="#7A5E2C" />
        </linearGradient>
        <linearGradient id="goldSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9C7A3A" />
          <stop offset="100%" stopColor="#C9A85C" />
        </linearGradient>
        <radialGradient id="haloGrad" cx="0.5" cy="0.4" r="0.55">
          <stop offset="0%" stopColor="#C9A85C" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#C9A85C" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#C9A85C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bookSpine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C1C22" />
          <stop offset="100%" stopColor="#0C0C0E" />
        </linearGradient>
        <linearGradient id="bookEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9C7A3A" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7A5E2C" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Halo de fundo */}
      <ellipse cx="300" cy="240" rx="240" ry="220" fill="url(#haloGrad)" />

      {/* Stack de livros */}
      <g>
        <rect x="160" y="468" width="280" height="22" rx="1" fill="url(#bookSpine)" stroke="rgba(201,168,92,0.25)" strokeWidth="0.6" />
        <rect x="160" y="468" width="280" height="3" fill="url(#bookEdge)" />
        <line x1="172" y1="479" x2="220" y2="479" stroke="#C9A85C" strokeWidth="0.4" opacity="0.7" />
        <line x1="172" y1="483" x2="200" y2="483" stroke="#C9A85C" strokeWidth="0.3" opacity="0.5" />

        <rect x="180" y="446" width="240" height="22" rx="1" fill="url(#bookSpine)" stroke="rgba(201,168,92,0.22)" strokeWidth="0.6" />
        <rect x="180" y="446" width="240" height="3" fill="url(#bookEdge)" opacity="0.8" />
        <line x1="192" y1="457" x2="232" y2="457" stroke="#C9A85C" strokeWidth="0.4" opacity="0.6" />
        <line x1="192" y1="461" x2="216" y2="461" stroke="#C9A85C" strokeWidth="0.3" opacity="0.4" />

        <rect x="200" y="424" width="200" height="22" rx="1" fill="url(#bookSpine)" stroke="rgba(201,168,92,0.2)" strokeWidth="0.6" />
        <rect x="200" y="424" width="200" height="3" fill="url(#bookEdge)" opacity="0.7" />
        <line x1="212" y1="435" x2="248" y2="435" stroke="#C9A85C" strokeWidth="0.4" opacity="0.6" />
      </g>

      {/* Base da balança */}
      <ellipse cx="300" cy="424" rx="32" ry="5" fill="#0C0C0E" stroke="rgba(201,168,92,0.3)" strokeWidth="0.6" />
      <rect x="284" y="412" width="32" height="14" rx="1" fill="url(#goldVert)" stroke="rgba(0,0,0,0.4)" strokeWidth="0.4" />
      <rect x="288" y="406" width="24" height="8" rx="1" fill="url(#goldHorz)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.3" />

      {/* Coluna */}
      <rect x="297" y="160" width="6" height="248" fill="url(#goldVert)" />
      <rect x="296" y="160" width="1.5" height="248" fill="#F4E9C4" opacity="0.6" />
      <rect x="302.5" y="160" width="1.5" height="248" fill="#7A5E2C" />

      {/* Topo ornamental */}
      <circle cx="300" cy="156" r="7" fill="url(#goldVert)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.4" />
      <circle cx="300" cy="156" r="3" fill="#F4E9C4" />
      <rect x="293" y="148" width="14" height="4" rx="1" fill="url(#goldHorz)" />

      {/* Braço horizontal */}
      <rect x="120" y="166" width="360" height="5" rx="1" fill="url(#goldHorz)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.3" />
      <rect x="120" y="171" width="360" height="2" fill="#7A5E2C" opacity="0.7" />

      <circle cx="120" cy="168.5" r="6" fill="url(#goldVert)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.4" />
      <circle cx="120" cy="168.5" r="2.5" fill="#F4E9C4" />
      <circle cx="480" cy="168.5" r="6" fill="url(#goldVert)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.4" />
      <circle cx="480" cy="168.5" r="2.5" fill="#F4E9C4" />

      {/* Correntes esquerda */}
      <g stroke="url(#goldSide)" strokeWidth="1.2" fill="none" opacity="0.95">
        <line x1="120" y1="172" x2="105" y2="220" />
        <line x1="120" y1="172" x2="135" y2="220" />
        <line x1="105" y1="220" x2="120" y2="260" />
        <line x1="135" y1="220" x2="120" y2="260" />
      </g>

      {/* Correntes direita */}
      <g stroke="url(#goldSide)" strokeWidth="1.2" fill="none" opacity="0.95">
        <line x1="480" y1="172" x2="465" y2="220" />
        <line x1="480" y1="172" x2="495" y2="220" />
        <line x1="465" y1="220" x2="480" y2="260" />
        <line x1="495" y1="220" x2="480" y2="260" />
      </g>

      {/* Prato esquerdo */}
      <g>
        <ellipse cx="120" cy="262" rx="62" ry="6" fill="rgba(0,0,0,0.5)" />
        <path d="M 60 260 Q 120 290 180 260 L 175 256 Q 120 282 65 256 Z" fill="url(#goldVert)" stroke="rgba(0,0,0,0.4)" strokeWidth="0.4" />
        <ellipse cx="120" cy="258" rx="60" ry="5" fill="none" stroke="#F4E9C4" strokeWidth="0.5" opacity="0.7" />
        <ellipse cx="120" cy="258" rx="60" ry="5" fill="rgba(244,233,196,0.06)" />
      </g>

      {/* Prato direito */}
      <g>
        <ellipse cx="480" cy="262" rx="62" ry="6" fill="rgba(0,0,0,0.5)" />
        <path d="M 420 260 Q 480 290 540 260 L 535 256 Q 480 282 425 256 Z" fill="url(#goldVert)" stroke="rgba(0,0,0,0.4)" strokeWidth="0.4" />
        <ellipse cx="480" cy="258" rx="60" ry="5" fill="none" stroke="#F4E9C4" strokeWidth="0.5" opacity="0.7" />
        <ellipse cx="480" cy="258" rx="60" ry="5" fill="rgba(244,233,196,0.06)" />
      </g>

      {/* Reflexo central */}
      <line x1="300" y1="156" x2="300" y2="408" stroke="#F4E9C4" strokeWidth="0.4" opacity="0.4" />
    </svg>
  );
}
