// One-line N.D. Footwear logo, drawn as text in the brand serif so it stays
// sharp at any size. `tone` picks gold for dark backgrounds or deep gold for light.
export function Logo({ tone = "deep", height = 34 }: { tone?: "deep" | "gold"; height?: number }) {
  return (
    <svg
      viewBox="0 0 420 80"
      height={height}
      width={(height * 420) / 80}
      role="img"
      aria-label="N.D. Footwear"
      className={`logo logo-${tone}`}
    >
      <text x="0" y="60" className="logo-mark">N.D.</text>
      <rect x="150" y="18" width="1.6" height="46" />
      <text x="170" y="52" className="logo-word">FOOTWEAR</text>
    </svg>
  );
}

export function ShoePlaceholder({ label }: { label?: string }) {
  return (
    <div className="shoe-placeholder" aria-label={label || "Photo coming soon"} role="img">
      <svg viewBox="0 0 200 100" aria-hidden="true">
        <path d="M14 74 L16 52 Q18 40 32 39 L62 37 Q74 20 92 18 Q100 18 104 26 L112 42 Q146 46 172 58 Q186 64 186 74 Z" />
        <rect x="10" y="74" width="180" height="10" rx="5" opacity=".55" />
      </svg>
      <span>Photo coming soon</span>
    </div>
  );
}
