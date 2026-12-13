import { useEffect, useMemo, useState } from 'react';
import {
  COUNTRIES,
  CountryRecord,
  EU_TRACKS,
  LangCode,
  RegimeStatus,
  resolveText,
  UI_COPY,
} from '../data/renovateData';
import {
  InfoPopup,
  InfoTopic,
  InfoTriggerButton,
  MultiColorRule,
  OtherEuGuidanceNote,
  scrollInputIntoView,
  useLockBodyScroll,
  useVisualViewportSheetBounds,
} from './ui/BrandPrimitives';
import { StructuredText } from '../utils/formatStructuredText';

interface LawObservatoryViewProps {
  selectedLang: LangCode;
  selectedCountryCode?: string;
  onSelectCountryCode?: (countryCode: string) => void;
  onInspectCountryPrerequisite?: (countryCode: string) => void;
}

const REGIME_PILL_CLASSES: Record<RegimeStatus, string> = {
  structured: 'bg-positive-surface text-on-positive border border-positive',
  conditional: 'bg-warning-surface text-on-warning border border-warning',
  restricted: 'bg-alert-surface text-alert-text border border-alert-red',
};

const REGIME_DOT_CLASSES: Record<RegimeStatus, string> = {
  structured: 'bg-positive',
  conditional: 'bg-warning',
  restricted: 'bg-alert-red',
};

function stripIsoPrefix(label: string, countryCode: string): string {
  const prefix = `${countryCode} · `;
  return label.startsWith(prefix) ? label.slice(prefix.length) : label;
}

export function LawObservatoryView({
  selectedLang,
  selectedCountryCode,
  onSelectCountryCode,
  onInspectCountryPrerequisite,
}: LawObservatoryViewProps) {
  const [internalCountryCode, setInternalCountryCode] = useState<string>(
    selectedCountryCode ?? 'EU'
  );
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeInfo, setActiveInfo] = useState<InfoTopic | null>(null);
  const [openTrackKeys, setOpenTrackKeys] = useState<string[]>([]);
  const [openCountryRows, setOpenCountryRows] = useState<string[]>([]);

  function toggleTrackKey(key: string) {
    setOpenTrackKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }

  function toggleCountryRow(key: string) {
    setOpenCountryRows((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }

  const activeCountryCode = selectedCountryCode ?? internalCountryCode;
  const setActiveCountryCode = (code: string) => {
    setInternalCountryCode(code);
    onSelectCountryCode?.(code);
  };

  useLockBodyScroll(sheetOpen);
  const { backdropStyle, sheetStyle } = useVisualViewportSheetBounds(sheetOpen);

  const copy = UI_COPY[selectedLang];

  useEffect(() => {
    if (!sheetOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSheetOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sheetOpen]);

  const selectedCountry =
    COUNTRIES.find((c) => c.countryCode === activeCountryCode) ?? COUNTRIES[0];

  const isEuOverview = selectedCountry.countryCode === 'EU';

  const activeCountryName = isEuOverview
    ? copy.euBaselineName
    : stripIsoPrefix(
        resolveText(selectedCountry.displayName, selectedLang),
        selectedCountry.countryCode
      );

  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matchesQuery = (c: CountryRecord) => {
      if (!q) return true;
      const localisedLabel = resolveText(c.displayName, selectedLang).toLowerCase();
      return (
        c.countryCode.toLowerCase().includes(q) ||
        c.isoNameEnGb.toLowerCase().includes(q) ||
        localisedLabel.includes(q)
      );
    };

    const showEu =
      !q ||
      'eu'.includes(q) ||
      copy.euBaselineName.toLowerCase().includes(q) ||
      'european union'.includes(q);

    const consortium = COUNTRIES.filter(
      (c) => c.countryCode !== 'EU' && c.scopeGroup === 'consortium' && matchesQuery(c)
    );
    const benchmarks = COUNTRIES.filter(
      (c) => c.scopeGroup === 'benchmark' && matchesQuery(c)
    );

    return { showEu, consortium, benchmarks };
  }, [searchQuery, selectedLang, copy.euBaselineName]);

  const hasAnySheetResult =
    groupedSections.showEu ||
    groupedSections.consortium.length > 0 ||
    groupedSections.benchmarks.length > 0;

  function handleSelectFromSheet(code: string) {
    setActiveCountryCode(code);
    setSheetOpen(false);
  }

  const portalButtons = [
    {
      label: copy.portalBtnPhyto,
      url: selectedCountry.officialUrls.phytosanitaryPortalUrl,
      icon: 'eco',
    },
    {
      label: copy.portalBtnAviation,
      url: selectedCountry.officialUrls.aviationPortalUrl,
      icon: 'flight',
    },
    {
      label: copy.portalBtnGeoZones,
      url: selectedCountry.officialUrls.geoZonesPortalUrl,
      icon: 'map',
    },
    {
      label: copy.portalBtnLegislation,
      url: selectedCountry.officialUrls.nationalLegislationUrl,
      icon: 'gavel',
    },
  ].filter((btn) => Boolean(btn.url));

  const fiveLineCard = [
    {
      label: copy.lineLegalBasis,
      value: resolveText(selectedCountry.legalBasis, selectedLang),
      mode: 'items' as const,
    },
    {
      label: copy.lineEligibleScenarios,
      value: resolveText(selectedCountry.eligibleScenarios, selectedLang),
      mode: 'clauses' as const,
    },
    {
      label: copy.lineAuthorisedPpps,
      value: resolveText(selectedCountry.authorisedPpps, selectedLang),
      mode: 'clauses' as const,
    },
    {
      label: copy.lineAviationReq,
      value: resolveText(selectedCountry.aviationRequirements, selectedLang),
      mode: 'items' as const,
    },
    {
      label: copy.lineApplicatorReq,
      value: resolveText(selectedCountry.applicatorRequirements, selectedLang),
      mode: 'items' as const,
    },
  ];

  function renderCountryRow(country: CountryRecord) {
    const isAct = country.countryCode === activeCountryCode;
    const cleanName = stripIsoPrefix(
      resolveText(country.displayName, selectedLang),
      country.countryCode
    );
    return (
      <button
        key={country.countryCode}
        type="button"
        role="option"
        aria-selected={isAct}
        onClick={() => handleSelectFromSheet(country.countryCode)}
        className={`w-full min-h-[48px] px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 text-left transition-colors duration-150 cursor-pointer ${
          isAct
            ? 'bg-brand-gold border-espresso text-ink font-bold'
            : 'bg-surface border-border-warm text-ink hover:border-espresso/40 hover:bg-cream-canvas/50'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`min-w-[36px] text-center px-1.5 py-0.5 rounded-md font-mono text-xs font-bold shrink-0 ${
              isAct
                ? 'bg-espresso text-white'
                : 'bg-cream-canvas border border-border-warm text-navy'
            }`}
          >
            {country.countryCode}
          </span>
          <span className="font-label text-sm font-semibold leading-snug">{cleanName}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${REGIME_DOT_CLASSES[country.regimeStatus]}`}
            aria-hidden="true"
          />
          {isAct && (
            <span
              className="material-symbols-outlined text-lg text-espresso shrink-0"
              aria-hidden="true"
            >
              check
            </span>
          )}
        </div>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      <InfoPopup topic={activeInfo} lang={selectedLang} onClose={() => setActiveInfo(null)} />

      {/* Header Title & Signature Strip */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="font-headline text-xl text-navy tracking-tight leading-snug">
              {copy.lawTitleSuffix}
            </h1>
            <p className="font-body text-xs text-ink-muted mt-0.5">{copy.lawHeaderSubtitle}</p>
          </div>
          <InfoTriggerButton
            label={copy.lawOverviewLabel}
            lang={selectedLang}
            onClick={() => setActiveInfo(copy.lawOverviewTopic)}
          />
        </div>
        <MultiColorRule />
      </div>

      {/* Single Compact "Country" Picker Bar (52px) */}
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={sheetOpen}
        aria-label={`${copy.countryBarLabel}: ${activeCountryName}. ${copy.changeCountryLabel}`}
        className="w-full min-h-[52px] px-3.5 py-2 rounded-xl bg-surface border border-border-warm hover:border-espresso/50 shadow-xs flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`px-2 py-1 rounded-lg font-mono text-xs font-bold shrink-0 ${
              isEuOverview
                ? 'bg-navy text-white'
                : 'bg-brand-gold text-ink border border-espresso/30'
            }`}
          >
            {selectedCountry.countryCode}
          </span>
          <div className="min-w-0">
            <span className="font-label text-[11px] font-semibold text-ink-muted leading-none block">
              {copy.countryBarLabel}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span className="font-title text-sm font-bold text-navy leading-snug">
                {activeCountryName}
              </span>
              {!isEuOverview && (
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${REGIME_DOT_CLASSES[selectedCountry.regimeStatus]}`}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 shrink-0 font-label text-xs font-semibold text-espresso">
          <span>{copy.changeCountryLabel}</span>
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            expand_more
          </span>
        </span>
      </button>

      {/* Above-the-Fold View: EU Baseline (2 Parallel Tracks) OR Selected Country Card */}
      {isEuOverview ? (
        <section className="flex flex-col gap-3" aria-label={copy.euBaselineName}>
          {EU_TRACKS.map((track) => {
            const activeLinks = track.links.filter((l) => Boolean(l.url));
            const conciseBadge =
              track.id === 'phytosanitary' ? copy.trackBadgePhyto : copy.trackBadgeAviation;
            return (
              <article
                key={track.id}
                className="rounded-xl bg-surface border border-border-warm p-4 flex flex-col gap-2.5 shadow-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md font-label text-xs font-bold ${
                      track.id === 'phytosanitary'
                        ? 'bg-warning-surface text-on-warning'
                        : 'bg-info-surface text-navy'
                    }`}
                  >
                    {conciseBadge}
                  </span>
                </div>

                <h2 className="font-headline text-base text-navy leading-snug">
                  {resolveText(track.title, selectedLang)}
                </h2>

                <p className="font-body text-xs sm:text-sm text-ink leading-relaxed">
                  {resolveText(track.summary, selectedLang)}
                </p>

                <div className="flex flex-col gap-1.5">
                  {track.keyPoints.map((pt, idx) => {
                    const pointKey = `${track.id}-${idx}`;
                    const isPointOpen = openTrackKeys.includes(pointKey);
                    const rawPoint = resolveText(pt, selectedLang);
                    const colonIdx = rawPoint.indexOf(':');
                    const pointHeader =
                      colonIdx > 0 ? rawPoint.slice(0, colonIdx).trim() : rawPoint;
                    const pointBody =
                      colonIdx > 0 ? rawPoint.slice(colonIdx + 1).trim() : '';

                    return (
                      <div
                        key={pointKey}
                        className="rounded-lg border border-border-warm bg-cream-canvas/80 overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          aria-expanded={isPointOpen}
                          onClick={() => toggleTrackKey(pointKey)}
                          className="w-full min-h-[42px] px-3 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer hover:bg-cream-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                        >
                          <span className="font-label text-xs sm:text-sm font-semibold text-ink leading-snug">
                            {pointHeader}
                          </span>
                          <span
                            className={`material-symbols-outlined text-lg text-espresso shrink-0 transition-transform duration-150 ${
                              isPointOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </button>
                        {isPointOpen && pointBody && (
                          <div className="px-3 pb-2.5 pt-2 border-t border-border-warm/80 bg-surface/65">
                            <StructuredText
                              text={pointBody}
                              mode="clauses"
                              lang={selectedLang}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {activeLinks.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {activeLinks.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] py-2 px-2.5 rounded-lg bg-info-surface border border-info-border hover:border-navy text-navy font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-[14px] shrink-0"
                          aria-hidden="true"
                        >
                          open_in_new
                        </span>
                        <span>{resolveText(lnk.label, selectedLang)}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="font-body text-xs text-ink-muted pt-1.5 border-t border-border-warm">
                    {copy.euTracksLinksPending}
                  </span>
                )}
              </article>
            );
          })}
          <OtherEuGuidanceNote lang={selectedLang} />
        </section>
      ) : (
        <section className="flex flex-col gap-2.5" aria-live="polite">
          <article className="rounded-xl bg-surface border border-border-warm p-4 flex flex-col gap-3 shadow-xs">
            <div className="flex flex-col gap-1.5 pb-2.5 border-b border-border-warm">
              <h2 className="font-headline text-lg text-navy leading-snug">
                {selectedCountry.countryCode} · {activeCountryName}
              </h2>
              <span
                className={`inline-flex self-start items-center gap-1.5 px-2.5 py-1 rounded-md font-label text-xs font-bold ${REGIME_PILL_CLASSES[selectedCountry.regimeStatus]}`}
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  {selectedCountry.regimeStatus === 'structured'
                    ? 'check_circle'
                    : selectedCountry.regimeStatus === 'conditional'
                      ? 'info'
                      : 'block'}
                </span>
                <span>{resolveText(selectedCountry.statusLabel, selectedLang)}</span>
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {fiveLineCard.map((row, idx) => {
                const rowKey = `${selectedCountry.countryCode}:${idx}`;
                const isRowOpen = openCountryRows.includes(rowKey);
                return (
                  <div
                    key={rowKey}
                    className="rounded-lg bg-cream-canvas/80 border border-border-warm overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isRowOpen}
                      onClick={() => toggleCountryRow(rowKey)}
                      className="w-full min-h-[42px] px-3 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer hover:bg-cream-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                    >
                      <span className="font-label text-xs sm:text-sm font-semibold text-navy leading-snug">
                        {row.label}
                      </span>
                      <span
                        className={`material-symbols-outlined text-lg text-espresso shrink-0 transition-transform duration-150 ${
                          isRowOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isRowOpen && (
                      <div className="px-3 pb-2.5 pt-2 border-t border-border-warm/80 bg-surface/65">
                        <StructuredText
                          text={row.value}
                          mode={row.mode}
                          lang={selectedLang}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Official External Portals (rendered ONLY when non-empty) */}
            <div className="rounded-lg bg-info-surface border border-info-border p-3 flex flex-col gap-2">
              <span className="font-mono text-xs font-semibold text-navy">
                {selectedCountry.officialUrls.phytosanitaryAuthorityName} ·{' '}
                {selectedCountry.officialUrls.aviationAuthorityName}
              </span>
              {portalButtons.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {portalButtons.map((btn) => (
                    <a
                      key={btn.label}
                      href={btn.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] py-2 px-2.5 rounded-lg bg-surface border border-info-border hover:border-navy text-navy font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-[14px] shrink-0"
                        aria-hidden="true"
                      >
                        {btn.icon}
                      </span>
                      <span>{btn.label}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="font-body text-xs text-ink-muted">{copy.portalsPendingNote}</p>
              )}
            </div>

            {onInspectCountryPrerequisite && (
              <button
                type="button"
                onClick={() => onInspectCountryPrerequisite(selectedCountry.countryCode)}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border-2 border-espresso bg-surface text-espresso hover:bg-espresso hover:text-white font-label text-xs font-bold transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  fact_check
                </span>
                <span>
                  {copy.runPrerequisitePrefix} {selectedCountry.countryCode}
                </span>
              </button>
            )}
          </article>
        </section>
      )}

      {/* Simplified Native-Feel Bottom Sheet Country Picker */}
      {sheetOpen && (
        <div
          style={backdropStyle}
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="country-sheet-title"
          onClick={() => setSheetOpen(false)}
        >
          <div
            style={sheetStyle}
            className="w-full max-w-md h-[82dvh] sm:h-auto sm:max-h-[82dvh] rounded-t-2xl sm:rounded-2xl bg-surface text-ink border-t sm:border border-border-warm shadow-2xl flex flex-col overflow-hidden overscroll-contain pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Search-Only Header */}
            <div className="px-4 pt-2.5 pb-3 border-b border-border-warm flex flex-col gap-2.5 shrink-0 bg-surface">
              <div
                className="w-10 h-1 rounded-full bg-border-strong mx-auto"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-2">
                <h2
                  id="country-sheet-title"
                  className="font-headline text-base text-navy leading-snug"
                >
                  {copy.sheetSelectCountryTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={copy.closeSheetAria}
                  className="w-9 h-9 rounded-full bg-cream-canvas border border-border-warm flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="relative">
                <span
                  className="material-symbols-outlined text-lg text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={(e) => scrollInputIntoView(e.currentTarget)}
                  placeholder={copy.countrySearchPlaceholder}
                  aria-label={copy.countrySearchAria}
                  className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl bg-cream-canvas border border-border-warm text-base text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-espresso focus:bg-surface"
                />
              </div>
            </div>

            {/* Clean Scrollable Single-Column List with Subtle Section Headers */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 flex flex-col gap-3"
              role="listbox"
              aria-label={copy.countrySelectorAria}
            >
              {groupedSections.showEu && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-ink-muted px-1">
                    {copy.sectionEuLabel}
                  </span>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isEuOverview}
                    onClick={() => handleSelectFromSheet('EU')}
                    className={`w-full min-h-[48px] px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 text-left transition-colors duration-150 cursor-pointer ${
                      isEuOverview
                        ? 'bg-info-surface border-navy text-navy font-bold'
                        : 'bg-cream-canvas/80 border-border-warm text-ink hover:border-navy/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="min-w-[36px] text-center px-1.5 py-0.5 rounded-md bg-navy text-white font-mono text-xs font-bold shrink-0">
                        EU
                      </span>
                      <span className="font-label text-sm font-semibold leading-snug">
                        {copy.euBaselineName}
                      </span>
                    </div>
                    {isEuOverview && (
                      <span
                        className="material-symbols-outlined text-lg text-navy shrink-0"
                        aria-hidden="true"
                      >
                        check
                      </span>
                    )}
                  </button>
                </div>
              )}

              {groupedSections.consortium.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-ink-muted px-1">
                    {copy.sectionConsortiumLabel}
                  </span>
                  {groupedSections.consortium.map(renderCountryRow)}
                </div>
              )}

              {groupedSections.benchmarks.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-ink-muted px-1">
                    {copy.sectionBenchmarkLabel}
                  </span>
                  {groupedSections.benchmarks.map(renderCountryRow)}
                </div>
              )}

              {!hasAnySheetResult && (
                <div className="rounded-xl bg-cream-canvas border border-border-warm p-4 text-center font-body text-xs text-ink-muted">
                  {copy.noCountriesMatch}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
