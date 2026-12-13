import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import { LangCode, UI_COPY } from '../../data/renovateData';

export function scrollInputIntoView(el: HTMLElement | null) {
  if (!el) return;
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  window.setTimeout(() => {
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 160);
}

export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const body = document.body;
    const prevCount = Number(body.dataset.scrollLockCount || '0');
    const nextCount = prevCount + 1;
    body.dataset.scrollLockCount = String(nextCount);
    if (prevCount === 0) {
      body.dataset.prevOverflow = body.style.overflow || '';
      body.dataset.prevOverscroll = body.style.overscrollBehavior || '';
      body.style.overflow = 'hidden';
      body.style.overscrollBehavior = 'contain';
    }
    return () => {
      const currentCount = Number(body.dataset.scrollLockCount || '1');
      const remaining = Math.max(0, currentCount - 1);
      body.dataset.scrollLockCount = String(remaining);
      if (remaining === 0) {
        body.style.overflow = body.dataset.prevOverflow ?? '';
        body.style.overscrollBehavior = body.dataset.prevOverscroll ?? '';
        delete body.dataset.prevOverflow;
        delete body.dataset.prevOverscroll;
        delete body.dataset.scrollLockCount;
      }
    };
  }, [locked]);
}

export function useVisualViewportSheetBounds(active: boolean): {
  backdropStyle?: CSSProperties;
  sheetStyle?: CSSProperties;
} {
  const [vvBounds, setVvBounds] = useState<{
    height: number;
    offsetTop: number;
    isShrunk: boolean;
  } | null>(null);

  useEffect(() => {
    if (!active) {
      setVvBounds(null);
      return;
    }

    const vv = window.visualViewport;
    if (!vv) return;

    const update = () => {
      const isShrunk = window.innerHeight - vv.height > 90;
      setVvBounds({
        height: vv.height,
        offsetTop: vv.offsetTop,
        isShrunk,
      });
    };

    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
    };
  }, [active]);

  if (!vvBounds || !vvBounds.isShrunk) {
    return {};
  }

  return {
    backdropStyle: {
      top: `${vvBounds.offsetTop}px`,
      height: `${vvBounds.height}px`,
      bottom: 'auto',
    },
    sheetStyle: {
      maxHeight: `${Math.max(240, Math.floor(vvBounds.height - 16))}px`,
    },
  };
}

const RENOVATE_STRIP_COLORS = [
  '#4E6254',
  '#EAE6DA',
  '#3D5B62',
  '#A8C4D4',
  '#7DA156',
  '#DCE9EC',
  '#16465B',
  '#6B9475',
  '#0F4C6C',
  '#C7E1DF',
  '#FFCC66',
  '#D9AF5B',
  '#513B33',
];

export function MultiColorRule({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid grid-cols-13 h-1 w-full rounded-full overflow-hidden ${className}`}
    >
      {RENOVATE_STRIP_COLORS.map((hex, i) => (
        <span key={i} style={{ backgroundColor: hex }} />
      ))}
    </div>
  );
}

export function renderLeadInText(text: string): ReactNode {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 75) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    return (
      <>
        <span className="font-semibold text-ink">{lead}</span>
        <span className="font-normal text-ink-muted">{rest}</span>
      </>
    );
  }
  return text;
}

export function MethodologicalDisclaimer({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div
      role="note"
      className="rounded-xl bg-info-surface/80 border border-info-border px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-ink"
    >
      <span
        className="material-symbols-outlined text-base text-navy shrink-0 mt-0.5"
        aria-hidden="true"
      >
        science
      </span>
      <div className="min-w-0 leading-relaxed">
        <strong className="font-label text-navy font-semibold block">{title}</strong>
        <span className="font-body text-ink-muted">{body}</span>
      </div>
    </div>
  );
}

const EASA_GEO_ZONES_URL =
  'https://www.easa.europa.eu/en/domains/drones-air-mobility/operating-drone/where-fly-easa-member-states-geo-zones';

export function OtherEuGuidanceNote({
  lang,
  compact = false,
}: {
  lang: LangCode;
  compact?: boolean;
}) {
  const { title, body, ctaLabel } = UI_COPY[lang].otherEuGuidance;
  return (
    <aside
      role="note"
      className={`rounded-xl bg-info-surface/75 border border-info-border flex flex-col ${
        compact ? 'p-3 gap-2' : 'p-4 gap-2.5 shadow-xs'
      }`}
    >
      <div className="flex items-start gap-2">
        <span
          className="material-symbols-outlined text-[18px] text-navy shrink-0 mt-0.5"
          aria-hidden="true"
        >
          public
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-label text-xs font-bold text-navy leading-snug">{title}</h3>
          <p className="font-body text-xs text-ink-muted leading-relaxed mt-1">{body}</p>
        </div>
      </div>

      <a
        href={EASA_GEO_ZONES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start min-h-[36px] py-1.5 px-3 rounded-lg bg-surface border border-info-border hover:border-navy text-navy font-label text-xs font-medium leading-tight inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
      >
        <span className="material-symbols-outlined text-[14px] shrink-0" aria-hidden="true">
          open_in_new
        </span>
        <span>{ctaLabel}</span>
      </a>
    </aside>
  );
}

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

export function EspressoTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: {
  tabs: TabOption<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="grid bg-espresso rounded-xl overflow-visible shadow-xs"
      style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
    >
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative min-h-[48px] px-2 py-2 text-center font-label text-xs font-medium leading-tight whitespace-normal flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${
              idx === 0 ? 'rounded-l-xl' : ''
            } ${idx === tabs.length - 1 ? 'rounded-r-xl' : ''} ${
              isActive
                ? 'bg-espresso-dark text-white font-semibold'
                : 'text-white/90 hover:bg-espresso-dark/60 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[8px] border-l-transparent border-r-transparent border-t-espresso-dark"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface InfoTopic {
  title: string;
  subtitle?: string;
  explanation: string;
  practicalTip?: string;
  sourceRef?: string;
}

export function InfoTriggerButton({
  label,
  lang = 'en-GB',
  onClick,
}: {
  label: string;
  lang?: LangCode;
  onClick: () => void;
}) {
  const copy = UI_COPY[lang];
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={`${copy.moreInfoAriaPrefix} ${label}`}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cream-canvas border border-border-warm text-espresso hover:bg-brand-gold hover:border-espresso/40 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        info
      </span>
    </button>
  );
}

export function InfoPopup({
  topic,
  lang = 'en-GB',
  onClose,
}: {
  topic: InfoTopic | null;
  lang?: LangCode;
  onClose: () => void;
}) {
  const copy = UI_COPY[lang];

  useLockBodyScroll(Boolean(topic));

  useEffect(() => {
    if (!topic) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-popup-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[82dvh] overflow-y-auto overscroll-contain rounded-2xl bg-surface text-ink border border-border-warm shadow-2xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col gap-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-brand-gold flex items-center justify-center shrink-0 text-ink">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                lightbulb
              </span>
            </span>
            <div>
              {topic.subtitle && (
                <span className="font-mono text-[11px] text-ink-muted block">
                  {topic.subtitle}
                </span>
              )}
              <h3
                id="info-popup-title"
                className="font-headline text-lg text-navy leading-snug"
              >
                {topic.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closePopupAria}
            className="w-9 h-9 rounded-full bg-cream-canvas border border-border-warm flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <MultiColorRule />

        <p className="font-body text-sm text-ink leading-relaxed">{topic.explanation}</p>

        {topic.practicalTip && (
          <div className="rounded-xl bg-info-surface border border-info-border p-3.5 text-xs sm:text-sm text-ink leading-relaxed">
            <strong className="font-label text-navy block mb-0.5">
              {copy.inPracticeLabel}
            </strong>
            <span>{topic.practicalTip}</span>
          </div>
        )}

        {topic.sourceRef && (
          <div className="flex items-start gap-1.5 px-1 text-xs text-ink-muted">
            <span className="material-symbols-outlined text-sm shrink-0 mt-0.5" aria-hidden="true">
              menu_book
            </span>
            <span className="font-mono leading-snug">
              {copy.sourceRefLabel}: {topic.sourceRef}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] w-full rounded-xl bg-espresso text-white font-label text-sm font-semibold hover:bg-espresso-dark transition-colors duration-150 cursor-pointer"
        >
          {copy.gotItLabel}
        </button>
      </div>
    </div>
  );
}

export function AccordionCard({
  title,
  summary,
  meta,
  badge,
  isOpen,
  lang = 'en-GB',
  onToggle,
  onInfo,
  children,
}: {
  title: string;
  summary: string;
  meta?: string;
  badge?: ReactNode;
  isOpen: boolean;
  lang?: LangCode;
  onToggle: () => void;
  onInfo?: () => void;
  children: ReactNode;
}) {
  const copy = UI_COPY[lang];
  return (
    <div
      className={`rounded-xl border transition-colors duration-150 ${
        isOpen
          ? 'bg-surface border-espresso/45 shadow-sm'
          : 'bg-surface border-border-warm hover:border-espresso/40'
      }`}
    >
      <div className="px-4 py-3.5 flex items-start justify-between gap-2.5">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
          className="min-w-0 flex-1 text-left flex flex-col gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg"
        >
          <div className="flex flex-wrap items-center gap-2">
            {badge}
            {meta && <span className="font-mono text-[11px] text-ink-muted">{meta}</span>}
          </div>
          <h3 className="font-title text-sm sm:text-base font-semibold text-ink leading-snug">
            {title}
          </h3>
          <p className="font-body text-xs sm:text-sm text-ink-muted leading-relaxed">
            {summary}
          </p>
        </button>

        <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
          {onInfo && <InfoTriggerButton label={title} lang={lang} onClick={onInfo} />}
          <button
            type="button"
            aria-label={
              isOpen
                ? `${copy.collapseAriaPrefix} ${title}`
                : `${copy.expandAriaPrefix} ${title}`
            }
            aria-expanded={isOpen}
            onClick={onToggle}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer ${
              isOpen
                ? 'bg-espresso text-white border-espresso'
                : 'bg-cream-canvas text-espresso border-border-warm'
            }`}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {isOpen ? 'remove' : 'add'}
            </span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="px-4 pb-4 pt-3 border-t border-border-warm">{children}</div>
      )}
    </div>
  );
}

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
  group?: string;
}

export function SelectDropdown<T extends string>({
  label,
  value,
  options,
  lang = 'en-GB',
  onChange,
  compact = false,
  onInfo,
}: {
  label?: string;
  value: T;
  options: DropdownOption<T>[];
  lang?: LangCode;
  onChange: (val: T) => void;
  compact?: boolean;
  onInfo?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  return (
    <div className="relative flex flex-col gap-1.5" ref={containerRef}>
      {label && (
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-xs font-semibold text-ink">{label}</span>
          {onInfo && <InfoTriggerButton label={label} lang={lang} onClick={onInfo} />}
        </div>
      )}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso ${
          compact
            ? 'min-h-[40px] px-3 py-1.5 bg-surface/95 border-espresso/25 text-ink hover:border-espresso'
            : 'min-h-[44px] px-3.5 py-2 bg-surface border-border-warm text-ink hover:border-espresso/50'
        }`}
      >
        <span className="font-body text-xs sm:text-sm font-medium text-ink text-left leading-snug">
          {activeOption?.label}
        </span>
        <span
          className={`material-symbols-outlined text-lg text-espresso transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 rounded-xl bg-surface border border-border-warm shadow-lg py-1.5 z-40 max-h-64 overflow-y-auto overscroll-contain"
        >
          {(() => {
            const hasGroups = options.some((opt) => Boolean(opt.group));
            const renderOption = (opt: DropdownOption<T>) => {
              const selected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-brand-gold text-ink font-semibold'
                      : 'text-ink hover:bg-cream-canvas'
                  }`}
                >
                  <span className="leading-snug">{opt.label}</span>
                  {opt.hint ? (
                    <span className="font-mono text-[11px] text-ink-muted shrink-0">
                      {opt.hint}
                    </span>
                  ) : (
                    selected && (
                      <span
                        className="material-symbols-outlined text-base text-espresso shrink-0"
                        aria-hidden="true"
                      >
                        check
                      </span>
                    )
                  )}
                </button>
              );
            };

            if (!hasGroups) {
              return options.map(renderOption);
            }

            const grouped: Array<{ groupLabel: string; items: DropdownOption<T>[] }> = [];
            for (const opt of options) {
              const groupLabel = opt.group || '';
              const existing = grouped.find((g) => g.groupLabel === groupLabel);
              if (existing) {
                existing.items.push(opt);
              } else {
                grouped.push({ groupLabel, items: [opt] });
              }
            }

            return grouped
              .filter((g) => g.items.length > 0)
              .map((g, idx) => (
                <div key={g.groupLabel || `group-${idx}`} className={idx > 0 ? 'mt-1 pt-1 border-t border-border-warm/60' : ''}>
                  {g.groupLabel && (
                    <div className="px-3.5 py-1 font-label text-[11px] font-semibold text-ink-muted">
                      {g.groupLabel}
                    </div>
                  )}
                  {g.items.map(renderOption)}
                </div>
              ));
          })()}
        </div>
      )}
    </div>
  );
}
