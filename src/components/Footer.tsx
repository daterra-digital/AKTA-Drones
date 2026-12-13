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
        <svg width="48" height="32" viewBox="0 0 54 36" className="block">
          <rect width="54" height="36" fill="#003399" />
          <g fill="#FFCC00" transform="translate(27,18)">
            <circle cx="0" cy="-11" r="1.4" />
            <circle cx="5.5" cy="-9.5" r="1.4" />
            <circle cx="9.5" cy="-5.5" r="1.4" />
            <circle cx="11" cy="0" r="1.4" />
            <circle cx="9.5" cy="5.5" r="1.4" />
            <circle cx="5.5" cy="9.5" r="1.4" />
            <circle cx="0" cy="11" r="1.4" />
            <circle cx="-5.5" cy="9.5" r="1.4" />
            <circle cx="-9.5" cy="5.5" r="1.4" />
            <circle cx="-11" cy="0" r="1.4" />
            <circle cx="-9.5" cy="-5.5" r="1.4" />
            <circle cx="-5.5" cy="-9.5" r="1.4" />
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
