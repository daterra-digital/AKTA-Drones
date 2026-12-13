import { LangCode, UI_COPY } from '../data/renovateData';

interface FooterProps {
  selectedLang: LangCode;
}

export function Footer({ selectedLang }: FooterProps) {
  const copy = UI_COPY[selectedLang];

  return (
    <footer className="pt-5 border-t border-border-warm flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div
        className="shrink-0 rounded-md overflow-hidden border border-border-warm shadow-xs"
        aria-label={copy.euFlagAria}
      >
        <svg width="48" height="32" viewBox="0 0 54 36" className="block" role="img" aria-label={copy.euFlagAria}>
          <defs>
            <polygon
              id="eu-star"
              points="0,-2 0.59,-0.62 1.9,-0.62 0.85,0.24 1.18,1.62 0,0.78 -1.18,1.62 -0.85,0.24 -1.9,-0.62 -0.59,-0.62"
              fill="#FFCC00"
            />
          </defs>
          <rect width="54" height="36" fill="#003399" />
          <g transform="translate(27,18)">
            <use href="#eu-star" transform="translate(0,-12)" />
            <use href="#eu-star" transform="translate(6,-10.39)" />
            <use href="#eu-star" transform="translate(10.39,-6)" />
            <use href="#eu-star" transform="translate(12,0)" />
            <use href="#eu-star" transform="translate(10.39,6)" />
            <use href="#eu-star" transform="translate(6,10.39)" />
            <use href="#eu-star" transform="translate(0,12)" />
            <use href="#eu-star" transform="translate(-6,10.39)" />
            <use href="#eu-star" transform="translate(-10.39,6)" />
            <use href="#eu-star" transform="translate(-12,0)" />
            <use href="#eu-star" transform="translate(-10.39,-6)" />
            <use href="#eu-star" transform="translate(-6,-10.39)" />
          </g>
        </svg>
      </div>
      <div className="flex flex-col gap-0.5">
        <p className="font-label text-xs font-semibold text-ink">{copy.footerFunding}</p>
        <p className="font-body text-xs text-ink-muted">{copy.footerDisclaimer}</p>
      </div>
    </footer>
  );
}
