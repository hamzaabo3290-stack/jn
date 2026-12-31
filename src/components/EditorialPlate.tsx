import type { PlateVariant } from '../data/atlas';

interface EditorialPlateProps {
  variant: PlateVariant;
  title: string;
  index: string;
  coordinates: string;
}

export function EditorialPlate({ variant, title, index, coordinates }: EditorialPlateProps) {
  return (
    <div className="relative w-full aspect-[16/9] bg-[#F3F4F6] border border-[#E5E7EB] overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 800 450"
        className="w-full h-full"
        role="img"
        aria-label={`Architectural line plate for ${title}`}
      >
        <defs>
          <pattern id={`grid-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E5E7EB" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill="#F8F9FA" />
        <rect width="800" height="450" fill={`url(#grid-${variant})`} />

        {variant === 'courtyard' && (
          <g stroke="#1E3A8A" strokeWidth="1.5" fill="none">
            <rect x="170" y="75" width="460" height="300" stroke="#111827" strokeWidth="2" />
            <rect x="255" y="135" width="290" height="180" fill="#FAFAFA" stroke="#1E3A8A" />
            <rect x="330" y="185" width="140" height="80" fill="#1E3A8A" fillOpacity="0.06" />
            <line x1="170" y1="225" x2="255" y2="225" strokeDasharray="4 4" />
            <line x1="545" y1="225" x2="630" y2="225" strokeDasharray="4 4" />
            <circle cx="400" cy="225" r="18" stroke="#111827" strokeWidth="1" />
            <line x1="255" y1="135" x2="545" y2="315" stroke="#9CA3AF" strokeWidth="0.75" />
            <line x1="545" y1="135" x2="255" y2="315" stroke="#9CA3AF" strokeWidth="0.75" />
          </g>
        )}

        {variant === 'alpine' && (
          <g fill="none" stroke="#1E3A8A">
            <path d="M 60 360 Q 220 260 370 290 T 740 240" stroke="#111827" strokeWidth="1.5" />
            <path d="M 60 325 Q 240 210 400 250 T 740 190" strokeOpacity="0.8" strokeWidth="1.25" />
            <path d="M 60 285 Q 260 155 420 205 T 740 140" strokeOpacity="0.65" strokeWidth="1.25" />
            <path d="M 60 240 Q 290 105 450 155 T 740 95" strokeOpacity="0.45" strokeWidth="1" />
            <path
              d="M 180 350 C 260 270 330 240 410 175 C 470 130 560 150 640 115"
              stroke="#1E3A8A"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="410" cy="175" r="6" fill="#1E3A8A" />
            <line x1="410" y1="175" x2="410" y2="380" stroke="#9CA3AF" strokeWidth="0.75" />
          </g>
        )}

        {variant === 'desert' && (
          <g fill="none" stroke="#111827">
            <circle cx="400" cy="245" r="155" stroke="#1E3A8A" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="400" cy="245" r="110" stroke="#1E3A8A" strokeOpacity="0.6" strokeWidth="1.25" />
            <circle cx="400" cy="245" r="62" stroke="#111827" strokeWidth="1.5" />
            <line x1="120" y1="245" x2="680" y2="245" stroke="#9CA3AF" strokeWidth="1" />
            <line x1="400" y1="55" x2="400" y2="405" stroke="#9CA3AF" strokeWidth="1" />
            <path d="M 338 245 A 62 62 0 0 1 462 245" fill="#1E3A8A" fillOpacity="0.06" />
            <circle cx="495" cy="160" r="3" fill="#1E3A8A" />
            <circle cx="315" cy="145" r="2.5" fill="#111827" />
            <circle cx="458" cy="122" r="2" fill="#111827" />
          </g>
        )}

        {variant === 'woodblock' && (
          <g fill="none">
            <rect x="200" y="95" width="320" height="220" stroke="#9CA3AF" strokeWidth="1" />
            <rect x="225" y="115" width="320" height="220" stroke="#1E3A8A" strokeOpacity="0.65" strokeWidth="1.25" />
            <rect x="250" y="135" width="320" height="220" fill="#FAFAFA" stroke="#111827" strokeWidth="1.75" />
            <path d="M 250 280 L 370 195 L 445 250 L 515 205 L 570 250" stroke="#1E3A8A" strokeWidth="1.5" />
            <path d="M 250 325 L 270 325 M 250 325 L 250 345" stroke="#111827" strokeWidth="2.5" />
            <line x1="410" y1="355" x2="440" y2="355" stroke="#111827" strokeWidth="2.5" />
          </g>
        )}

        {variant === 'joinery' && (
          <g fill="none" stroke="#111827" strokeWidth="1.5">
            <polygon points="150,210 385,150 385,205 150,265" fill="#FAFAFA" />
            <polygon points="385,150 425,165 425,220 385,205" fill="#E5E7EB" />
            <polygon points="415,245 650,185 650,240 415,300" fill="#FAFAFA" />
            <polygon points="370,225 415,245 415,300 370,280" fill="#1E3A8A" fillOpacity="0.12" stroke="#1E3A8A" />
            <polygon points="392,108 408,114 408,162 392,156" fill="#1E3A8A" fillOpacity="0.2" stroke="#1E3A8A" />
            <line x1="400" y1="162" x2="400" y2="262" stroke="#1E3A8A" strokeDasharray="4 4" strokeWidth="1" />
          </g>
        )}

        {variant === 'field' && (
          <g fill="none">
            {[28, 56, 84, 112, 140, 168].map((r, i) => (
              <circle
                key={r}
                cx="315"
                cy="225"
                r={r}
                stroke="#1E3A8A"
                strokeOpacity={0.85 - i * 0.12}
                strokeWidth={1.25}
              />
            ))}
            {[28, 56, 84, 112, 140, 168].map((r, i) => (
              <circle
                key={r}
                cx="485"
                cy="225"
                r={r}
                stroke="#111827"
                strokeOpacity={0.65 - i * 0.1}
                strokeWidth={1}
              />
            ))}
            <line x1="315" y1="225" x2="485" y2="225" stroke="#111827" strokeWidth="1.5" />
            <circle cx="315" cy="225" r="4" fill="#1E3A8A" />
            <circle cx="485" cy="225" r="4" fill="#111827" />
          </g>
        )}

        {variant === 'projection' && (
          <g fill="none">
            <rect x="140" y="130" width="120" height="190" stroke="#111827" strokeWidth="1.75" fill="#FAFAFA" />
            <rect x="160" y="155" width="80" height="55" stroke="#1E3A8A" strokeWidth="1.25" />
            <rect x="160" y="230" width="80" height="55" stroke="#9CA3AF" strokeWidth="1" />
            <polygon points="260,185 650,95 650,355 260,265" fill="#1E3A8A" fillOpacity="0.06" stroke="#1E3A8A" strokeWidth="1.25" />
            <line x1="650" y1="85" x2="650" y2="365" stroke="#111827" strokeWidth="3" />
          </g>
        )}

        {variant === 'timber' && (
          <g fill="none" stroke="#111827" strokeWidth="1.5">
            <rect x="160" y="140" width="480" height="170" />
            <line x1="280" y1="140" x2="280" y2="310" stroke="#1E3A8A" />
            <line x1="400" y1="140" x2="400" y2="310" stroke="#1E3A8A" />
            <line x1="520" y1="140" x2="520" y2="310" stroke="#1E3A8A" />
          </g>
        )}

        {variant === 'ceramics' && (
          <g fill="none" stroke="#111827" strokeWidth="1.5">
            <path d="M 270 185 Q 270 305 400 305 Q 530 305 530 185 Z" fill="#FAFAFA" />
            <ellipse cx="400" cy="185" rx="130" ry="28" stroke="#1E3A8A" />
            <line x1="350" y1="305" x2="450" y2="305" strokeWidth="3" />
          </g>
        )}

        <text
          x="36"
          y="42"
          fill="#52525B"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="1"
        >
          PLATE {index}
        </text>
        <text
          x="764"
          y="42"
          textAnchor="end"
          fill="#52525B"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          {coordinates}
        </text>
        <text
          x="36"
          y="420"
          fill="#111827"
          fontSize="13"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
        >
          {title}
        </text>
      </svg>
    </div>
  );
}
