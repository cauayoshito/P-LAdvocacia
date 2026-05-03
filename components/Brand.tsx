interface BrandProps {
  size?: "sm" | "md" | "lg";
  showMeta?: boolean;
}

export default function Brand({ size = "sm", showMeta = true }: BrandProps) {
  const markSize = {
    sm: "text-[1.85rem]",
    md: "text-3xl",
    lg: "text-[2.2rem]",
  }[size];

  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      <span
        className={`font-display font-light leading-none tracking-[-0.03em] ${markSize}`}
      >
        <span className="text-gold-shine">P</span>
        <span className="text-gold-shine italic">&amp;</span>
        <span className="text-gold-shine">L</span>
      </span>

      {showMeta && (
        <span className="hidden sm:flex flex-col gap-[0.15rem] border-l border-line pl-3.5">
          <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-gold-300 leading-tight">
            Advocacia
          </span>
          <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-gold-300/55 leading-tight">
            Consultoria Jurídica
          </span>
        </span>
      )}
    </span>
  );
}
