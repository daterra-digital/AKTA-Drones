import { LangCode, UI_COPY } from '../data/renovateData';
import { InfoTopic } from './ui/BrandPrimitives';

interface ConsensusInfographicSvgProps {
  selectedLang: LangCode;
  onSelectTopic: (topic: InfoTopic) => void;
}

export function ConsensusInfographicSvg({
  selectedLang,
  onSelectTopic,
}: ConsensusInfographicSvgProps) {
  const copy = UI_COPY[selectedLang];
  const h = copy.infographicHotspots;

  const hotspots: {
    key: 'downwash' | 'ulv' | 'exposure' | 'gaps';
    cx: number;
    cy: number;
    num: string;
    label: string;
    topic: InfoTopic;
  }[] = [
    { key: 'downwash', cx: 185, cy: 108, num: '1', label: h.downwash.label, topic: h.downwash.topic },
    { key: 'ulv', cx: 295, cy: 148, num: '2', label: h.ulv.label, topic: h.ulv.topic },
    { key: 'exposure', cx: 68, cy: 162, num: '3', label: h.exposure.label, topic: h.exposure.topic },
    { key: 'gaps', cx: 185, cy: 204, num: '4', label: h.gaps.label, topic: h.gaps.topic },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border border-border-warm overflow-hidden bg-info-surface">
        <svg
          viewBox="0 0 360 232"
          className="w-full h-auto block"
          role="img"
          aria-label={copy.infographicSvgAria}
        >
          <defs>
            <linearGradient id="consensusSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6F0FA" />
              <stop offset="100%" stopColor="#FAF8F2" />
            </linearGradient>
            <linearGradient id="wakeCone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFCC66" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#15803D" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          <rect width="360" height="232" fill="url(#consensusSky)" />

          {/* Subtle terraced slope ground */}
          <path
            d="M 0 185 L 110 185 L 122 172 L 235 172 L 248 160 L 360 160 L 360 232 L 0 232 Z"
            fill="#EFE8D8"
            stroke="#513B33"
            strokeWidth="1.6"
          />

          {/* Vine canopy schematics */}
          {[
            { x: 145, y: 142 },
            { x: 185, y: 142 },
            { x: 225, y: 142 },
            { x: 278, y: 130 },
          ].map((v, i) => (
            <g key={i} transform={`translate(${v.x}, ${v.y})`}>
              <line x1="0" y1="8" x2="0" y2="30" stroke="#513B33" strokeWidth="2.2" />
              <ellipse cx="0" cy="8" rx="14" ry="12" fill="#4E7A48" stroke="#14532D" strokeWidth="1.2" />
            </g>
          ))}

          {/* Static Rotor Wake Envelope (Conceptual Only) */}
          <polygon points="154,68 216,68 242,146 128,146" fill="url(#wakeCone)" />

          {/* Conceptual Drift Plume Arrow */}
          <path
            d="M 218 118 Q 258 116 312 132"
            fill="none"
            stroke="#B45309"
            strokeWidth="1.8"
            strokeDasharray="5 3"
          />
          <polygon points="310,127 320,134 308,137" fill="#B45309" />

          {/* Remote Operator Separation Schematic (Left Terrace) */}
          <g transform="translate(46, 152)">
            <circle cx="0" cy="-12" r="5" fill="#0B1A6D" />
            <path d="M -6 8 L -3 -5 L 3 -5 L 6 8 Z" fill="#0B1A6D" />
            <line x1="6" y1="-2" x2="14" y2="-6" stroke="#513B33" strokeWidth="1.5" />
          </g>
          <line
            x1="62"
            y1="146"
            x2="132"
            y2="92"
            stroke="#0B1A6D"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.65"
          />

          {/* Generic Multi-Rotor UAS Silhouette (Brand-Neutral) */}
          <g transform="translate(185, 56)">
            <line x1="-30" y1="-2" x2="30" y2="-2" stroke="#1A1412" strokeWidth="2.4" />
            <ellipse cx="-30" cy="-5" rx="14" ry="2.4" fill="#513B33" />
            <ellipse cx="30" cy="-5" rx="14" ry="2.4" fill="#513B33" />
            <rect
              x="-14"
              y="-6"
              width="28"
              height="12"
              rx="4"
              fill="#FFCC66"
              stroke="#1A1412"
              strokeWidth="1.6"
            />
            <rect
              x="-9"
              y="6"
              width="18"
              height="6"
              rx="2"
              fill="#FFFFFF"
              stroke="#1A1412"
              strokeWidth="1.2"
            />
          </g>

          {/* Clickable Numbered Hotspots */}
          {hotspots.map((spot) => (
            <g
              key={spot.key}
              transform={`translate(${spot.cx}, ${spot.cy})`}
              onClick={() => onSelectTopic(spot.topic)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTopic(spot.topic);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={spot.label}
              style={{ cursor: 'pointer' }}
            >
              <circle r="13" fill="#0B1A6D" stroke="#FFFFFF" strokeWidth="2" />
              <text
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {spot.num}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Accessible Tap Buttons for Hotspots (1-4) */}
      <div className="grid grid-cols-2 gap-1.5">
        {hotspots.map((spot) => (
          <button
            key={spot.key}
            type="button"
            onClick={() => onSelectTopic(spot.topic)}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-cream-canvas border border-border-warm hover:border-espresso/50 hover:bg-brand-amber-tint text-left flex items-center justify-between gap-1.5 cursor-pointer transition-colors"
          >
            <span className="font-label text-xs font-semibold text-navy leading-tight">
              {spot.label}
            </span>
            <span
              className="material-symbols-outlined text-base text-espresso shrink-0"
              aria-hidden="true"
            >
              info
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
