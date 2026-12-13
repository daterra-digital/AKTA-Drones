import {
  LangCode,
  PARTNER_LANGUAGES,
  ScreenId,
  UI_COPY,
} from '../data/renovateData';
import { MultiColorRule, SelectDropdown } from './ui/BrandPrimitives';

interface WelcomeViewProps {
  selectedLang: LangCode;
  onSelectLang: (code: LangCode) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function WelcomeView({
  selectedLang,
  onSelectLang,
  onNavigate,
}: WelcomeViewProps) {
  const copy = UI_COPY[selectedLang];

  const pillars: {
    id: ScreenId;
    icon: string;
    title: string;
    note: string;
  }[] = [
    {
      id: 'law-observatory',
      icon: 'gavel',
      title: copy.welcomePillarLawTitle,
      note: copy.welcomePillarLawNote,
    },
    {
      id: 'science-hub',
      icon: 'science',
      title: copy.welcomePillarScienceTitle,
      note: copy.welcomePillarScienceNote,
    },
    {
      id: 'videos-checklist',
      icon: 'checklist',
      title: copy.welcomePillarVideosTitle,
      note: copy.welcomePillarVideosNote,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Hero Card — Clean Mobile-First Entry */}
      <section className="rounded-2xl bg-surface border border-border-warm p-5 flex flex-col gap-3.5 shadow-xs">
        <div className="inline-flex self-start items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-amber-tint border border-brand-gold text-espresso font-mono text-[11px] font-bold">
          <span className="material-symbols-outlined text-sm" aria-hidden="true">
            verified
          </span>
          <span>{copy.welcomeBadge}</span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-2xl text-navy tracking-tight leading-snug">
            {copy.welcomeTitle}
          </h1>
          <MultiColorRule />
        </div>

        <p className="font-body text-sm text-ink-muted leading-relaxed">
          {copy.welcomeLead}
        </p>

        {/* Quick Language Selector synced with Header */}
        <div className="pt-1">
          <SelectDropdown<LangCode>
            label={copy.welcomeQuickLangLabel}
            value={selectedLang}
            lang={selectedLang}
            onChange={onSelectLang}
            options={PARTNER_LANGUAGES.map((l) => ({
              value: l.code,
              label: l.name,
              hint: l.shortTag,
            }))}
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate('law-observatory')}
          className="mt-1 min-h-[48px] w-full rounded-xl bg-espresso hover:bg-espresso-dark text-white font-label text-sm font-bold flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer shadow-xs"
        >
          <span>{copy.welcomeExploreCta}</span>
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>

      {/* 3 Concise Pillars — Direct Tap-to-Module */}
      <section className="flex flex-col gap-2.5" aria-label={copy.welcomePillarsAria}>
        {pillars.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => onNavigate(pillar.id)}
            className="text-left rounded-xl bg-surface border border-border-warm hover:border-espresso/50 p-3.5 flex items-start gap-3 transition-colors duration-150 cursor-pointer shadow-xs"
          >
            <span className="w-10 h-10 rounded-xl bg-brand-gold/90 text-ink flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {pillar.icon}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-sm font-bold text-navy leading-snug">
                  {pillar.title}
                </h2>
                <span
                  className="material-symbols-outlined text-base text-ink-muted shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </div>
              <p className="font-body text-xs text-ink-muted leading-relaxed mt-0.5">
                {pillar.note}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* Consortium Acknowledgement */}
      <section className="rounded-xl bg-cream-canvas border border-border-warm p-4 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-base text-espresso" aria-hidden="true">
            groups
          </span>
          <h2 className="font-label text-xs font-bold text-ink">
            {copy.welcomeConsortiumTitle}
          </h2>
        </div>
        <p className="font-body text-xs text-ink-muted leading-relaxed">
          {copy.welcomeConsortiumNote}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {['EU', 'PT', 'ES', 'FR', 'IT', 'BE', 'PL', 'CY', 'CZ'].map((code) => (
            <span
              key={code}
              className="px-2 py-0.5 rounded-md bg-surface border border-border-warm font-mono text-[11px] font-semibold text-navy"
            >
              {code}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
