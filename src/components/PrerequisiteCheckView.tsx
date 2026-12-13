import { useEffect, useMemo, useState } from 'react';
import { COUNTRIES, LangCode, resolveText, UI_COPY } from '../data/renovateData';
import {
  InfoPopup,
  InfoTopic,
  InfoTriggerButton,
  MethodologicalDisclaimer,
  MultiColorRule,
  OtherEuGuidanceNote,
  SelectDropdown,
  useLockBodyScroll,
  useVisualViewportSheetBounds,
} from './ui/BrandPrimitives';
import { BulletList } from '../utils/formatStructuredText';

interface PrerequisiteCheckViewProps {
  selectedLang: LangCode;
  countryCode?: string;
  onSelectCountryCode?: (countryCode: string) => void;
  initialCountryCode?: string;
}

type ScenarioAnswer = 'steep-no-ground' | 'flat-accessible' | 'experimental-rd';
type PppAnswer = 'yes' | 'no' | 'unsure';
type CredentialsAnswer = 'yes' | 'no';

type PreliminaryVerdict = 'legal_block' | 'derogation_required' | 'verify_national';

export function PrerequisiteCheckView({
  selectedLang,
  countryCode: controlledCountryCode,
  onSelectCountryCode,
  initialCountryCode = 'PT',
}: PrerequisiteCheckViewProps) {
  const legalCheckCountries = useMemo(
    () => COUNTRIES.filter((c) => c.countryCode !== 'EU'),
    []
  );
  const fallbackCountry = useMemo(
    () => legalCheckCountries.find((c) => c.countryCode === 'PT') ?? legalCheckCountries[0],
    [legalCheckCountries]
  );

  const [internalCountryCode, setInternalCountryCode] = useState<string>(
    controlledCountryCode ?? initialCountryCode
  );
  const [scenario, setScenario] = useState<ScenarioAnswer>('steep-no-ground');
  const [pppLabel, setPppLabel] = useState<PppAnswer>('yes');
  const [credentials, setCredentials] = useState<CredentialsAnswer>('yes');
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);
  const [activeInfo, setActiveInfo] = useState<InfoTopic | null>(null);

  const countryCode = controlledCountryCode ?? internalCountryCode;
  const setCountryCode = (nextCode: string) => {
    setInternalCountryCode(nextCode);
    onSelectCountryCode?.(nextCode);
  };

  useLockBodyScroll(sheetOpen);
  const { backdropStyle, sheetStyle } = useVisualViewportSheetBounds(sheetOpen);

  useEffect(() => {
    if (!controlledCountryCode) {
      setInternalCountryCode(initialCountryCode);
    }
  }, [initialCountryCode, controlledCountryCode]);

  useEffect(() => {
    if (
      fallbackCountry &&
      !legalCheckCountries.some((c) => c.countryCode === countryCode)
    ) {
      setInternalCountryCode(fallbackCountry.countryCode);
      onSelectCountryCode?.(fallbackCountry.countryCode);
    }
  }, [countryCode, legalCheckCountries, fallbackCountry, onSelectCountryCode]);

  useEffect(() => {
    if (!sheetOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSheetOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sheetOpen]);

  const copy = UI_COPY[selectedLang];
  const country =
    legalCheckCountries.find((c) => c.countryCode === countryCode) ?? fallbackCountry;
  const countryName = resolveText(country.displayName, selectedLang);

  const scenarioShortLabel =
    scenario === 'steep-no-ground'
      ? copy.scenarioShort.steepNoGround
      : scenario === 'flat-accessible'
        ? copy.scenarioShort.flatAccessible
        : copy.scenarioShort.experimentalRd;

  const pppShortLabel =
    pppLabel === 'yes'
      ? copy.pppShort.yes
      : pppLabel === 'no'
        ? copy.pppShort.no
        : copy.pppShort.unsure;

  const credentialsShortLabel =
    credentials === 'yes' ? copy.credentialsShort.yes : copy.credentialsShort.no;

  const activeScenarioSummary = `${country.countryCode} · ${scenarioShortLabel} · ${pppShortLabel} · ${credentialsShortLabel}`;

  const evaluation = useMemo(() => {
    const reasons: string[] = [];
    const r = copy.prereqReasons;
    const isEuBaseline = country.countryCode === 'EU';
    const { commercialAllowed, derogationPathExists, requiresPppAerialLabel } =
      country.prerequisiteRules;

    let hardBlock = false;
    let needsDerogationOrReview = false;

    if (isEuBaseline) {
      needsDerogationOrReview = true;
      reasons.push(r.euBaselineArt9Note);
    } else if (!commercialAllowed && !derogationPathExists && scenario !== 'experimental-rd') {
      hardBlock = true;
      reasons.push(r.noCommercialRAndDOnly);
    }

    if (scenario === 'flat-accessible') {
      hardBlock = true;
      reasons.push(r.flatGroundAlternative);
    }

    if (requiresPppAerialLabel && pppLabel === 'no') {
      hardBlock = true;
      reasons.push(r.pppLabelMissing);
    } else if (pppLabel === 'unsure') {
      needsDerogationOrReview = true;
      reasons.push(r.pppLabelUnsure);
    }

    if (credentials === 'no') {
      hardBlock = true;
      reasons.push(r.credentialsMissing);
    }

    if (isEuBaseline) {
      reasons.push(r.euSelectMemberStatePrompt);
    } else if (
      !hardBlock &&
      (scenario === 'experimental-rd' || !commercialAllowed || derogationPathExists)
    ) {
      needsDerogationOrReview = true;
      reasons.push(r.derogationPathNote);
    }

    let verdict: PreliminaryVerdict = 'verify_national';
    let verdictTitle = copy.verdictVerifyNational;
    let verdictCls = 'bg-positive-surface text-on-positive border-positive';

    if (hardBlock) {
      verdict = 'legal_block';
      verdictTitle = copy.verdictLegalBlock;
      verdictCls = 'bg-alert-surface text-alert-text border-alert-red';
    } else if (needsDerogationOrReview) {
      verdict = 'derogation_required';
      verdictTitle = copy.verdictDerogationRequired;
      verdictCls = 'bg-warning-surface text-on-warning border-warning';
    }

    if (reasons.length === 0) {
      reasons.push(r.confirmPortalsNote);
    }

    return { verdict, verdictTitle, verdictCls, reasons };
  }, [country, scenario, pppLabel, credentials, copy]);

  const portalLinks = [
    {
      label: copy.portalBtnPhyto,
      url: country.officialUrls.phytosanitaryPortalUrl,
      icon: 'eco',
    },
    {
      label: copy.portalBtnAviation,
      url: country.officialUrls.aviationPortalUrl,
      icon: 'flight',
    },
    {
      label: copy.portalBtnGeoZones,
      url: country.officialUrls.geoZonesPortalUrl,
      icon: 'map',
    },
    {
      label: copy.portalBtnLegislation,
      url: country.officialUrls.nationalLegislationUrl,
      icon: 'gavel',
    },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="flex flex-col gap-3.5">
      <InfoPopup topic={activeInfo} lang={selectedLang} onClose={() => setActiveInfo(null)} />

      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="font-headline text-xl text-navy tracking-tight leading-snug">
              {copy.prereqTitleSuffix}
            </h1>
            <p className="font-body text-xs text-ink-muted mt-0.5">{copy.prereqSubtitle}</p>
          </div>
          <InfoTriggerButton
            label={copy.prereqInfoAria}
            lang={selectedLang}
            onClick={() => setActiveInfo(copy.prereqInfoTopic)}
          />
        </div>
        <MultiColorRule />
      </div>

      {/* Compact Active Scenario Bar (~56-64px) */}
      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={sheetOpen}
        className="w-full min-h-[58px] px-3.5 py-2.5 rounded-xl bg-surface border border-border-warm hover:border-espresso/50 shadow-xs flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
      >
        <div className="min-w-0 flex-1">
          <span className="font-label text-[11px] font-semibold text-ink-muted leading-none block">
            {copy.scenarioBarLabel}
          </span>
          <span className="font-title text-xs sm:text-sm font-bold text-navy leading-snug mt-1 block">
            {activeScenarioSummary}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-lg bg-cream-canvas border border-border-warm font-label text-xs font-semibold text-espresso">
          <span className="material-symbols-outlined text-sm" aria-hidden="true">
            tune
          </span>
          <span>{copy.editScenarioLabel}</span>
        </span>
      </button>

      {/* Preliminary Status Verdict Card — Immediately Above the Fold */}
      <section
        className="rounded-xl bg-surface border border-border-warm p-4 flex flex-col gap-3 shadow-xs"
        aria-live="polite"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-title text-sm font-bold text-navy leading-snug">
            {countryName}
          </h2>

          <div
            className={`inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-md border font-label text-xs font-bold ${evaluation.verdictCls}`}
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              {evaluation.verdict === 'verify_national'
                ? 'verified_user'
                : evaluation.verdict === 'derogation_required'
                  ? 'info'
                  : 'block'}
            </span>
            <span>{evaluation.verdictTitle}</span>
          </div>
        </div>

        <div className="rounded-lg bg-cream-canvas p-3 border border-border-warm">
          <h2 className="font-label text-xs font-bold text-ink mb-1.5">
            {copy.missingPrerequisitesTitle}
          </h2>
          <BulletList items={evaluation.reasons} />
        </div>

        {/* Direct Official Authorities Links */}
        <div className="rounded-lg bg-info-surface border border-info-border p-3 flex flex-col gap-2">
          <span className="font-label text-xs font-bold text-navy">
            {country.countryCode === 'EU'
              ? copy.officialEuAuthoritiesBoxTitle
              : copy.officialAuthoritiesBoxTitle}
          </span>
          <span className="font-mono text-xs text-ink">
            {country.officialUrls.phytosanitaryAuthorityName} ·{' '}
            {country.officialUrls.aviationAuthorityName}
          </span>
          {portalLinks.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {portalLinks.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] py-2 px-2.5 rounded-lg bg-surface border border-info-border hover:border-navy text-navy font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-[14px] shrink-0"
                    aria-hidden="true"
                  >
                    {lnk.icon}
                  </span>
                  <span>{lnk.label}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="font-body text-xs text-ink-muted">{copy.portalsPendingNote}</p>
          )}
        </div>
      </section>

      <MethodologicalDisclaimer
        title={copy.prereqDisclaimerTitle}
        body={copy.prereqDisclaimerBody}
      />

      {/* Bottom Sheet Popup for Editing 4 Scenario Questions */}
      {sheetOpen && (
        <div
          style={backdropStyle}
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scenario-sheet-title"
          onClick={() => setSheetOpen(false)}
        >
          <div
            style={sheetStyle}
            className="w-full max-w-md max-h-[82dvh] rounded-t-2xl sm:rounded-2xl bg-surface text-ink border-t sm:border border-border-warm shadow-2xl flex flex-col overflow-hidden overscroll-contain pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Header */}
            <div className="px-4 pt-2.5 pb-3 border-b border-border-warm flex flex-col gap-2 shrink-0 bg-surface">
              <div
                className="w-10 h-1 rounded-full bg-border-strong mx-auto"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="scenario-sheet-title"
                  className="font-headline text-base text-navy leading-snug"
                >
                  {copy.sheetScenarioTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={copy.closeScenarioSheetAria}
                  className="w-9 h-9 rounded-full bg-cream-canvas border border-border-warm flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            {/* 4 Questions Scrollable Area */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3.5 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <SelectDropdown
                  label={copy.q1Country}
                  value={country.countryCode}
                  lang={selectedLang}
                  onChange={setCountryCode}
                  options={legalCheckCountries.map((c) => ({
                    value: c.countryCode,
                    label: resolveText(c.displayName, selectedLang),
                    hint: c.countryCode,
                    group:
                      c.scopeGroup === 'benchmark'
                        ? copy.sectionBenchmarkLabel
                        : copy.sectionConsortiumLabel,
                  }))}
                />
                <OtherEuGuidanceNote lang={selectedLang} compact />
              </div>

              {/* Q2 Scenario */}
              <div className="flex flex-col gap-1.5" role="radiogroup" aria-label={copy.q2Scenario}>
                <span className="font-label text-xs font-semibold text-ink">{copy.q2Scenario}</span>
                {(
                  [
                    { val: 'steep-no-ground', label: copy.scenarioOptions.steepNoGround },
                    { val: 'flat-accessible', label: copy.scenarioOptions.flatAccessible },
                    { val: 'experimental-rd', label: copy.scenarioOptions.experimentalRd },
                  ] as const
                ).map((opt) => {
                  const selected = scenario === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setScenario(opt.val)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-brand-gold border-espresso text-ink font-semibold'
                          : 'bg-cream-canvas/60 border-border-warm text-ink hover:border-espresso/40'
                      }`}
                    >
                      <span className="leading-snug">{opt.label}</span>
                      <span
                        className={`material-symbols-outlined text-lg shrink-0 ${
                          selected ? 'text-espresso' : 'text-ink-muted/60'
                        }`}
                        aria-hidden="true"
                      >
                        {selected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Q3 PPP Label */}
              <div className="flex flex-col gap-1.5" role="radiogroup" aria-label={copy.q3PppLabel}>
                <span className="font-label text-xs font-semibold text-ink">{copy.q3PppLabel}</span>
                {(
                  [
                    { val: 'yes', label: copy.pppOptions.yes },
                    { val: 'no', label: copy.pppOptions.no },
                    { val: 'unsure', label: copy.pppOptions.unsure },
                  ] as const
                ).map((opt) => {
                  const selected = pppLabel === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPppLabel(opt.val)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-brand-gold border-espresso text-ink font-semibold'
                          : 'bg-cream-canvas/60 border-border-warm text-ink hover:border-espresso/40'
                      }`}
                    >
                      <span className="leading-snug">{opt.label}</span>
                      <span
                        className={`material-symbols-outlined text-lg shrink-0 ${
                          selected ? 'text-espresso' : 'text-ink-muted/60'
                        }`}
                        aria-hidden="true"
                      >
                        {selected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Q4 Credentials */}
              <div
                className="flex flex-col gap-1.5"
                role="radiogroup"
                aria-label={copy.q4Credentials}
              >
                <span className="font-label text-xs font-semibold text-ink">
                  {copy.q4Credentials}
                </span>
                {(
                  [
                    { val: 'yes', label: copy.credentialsOptions.yes },
                    { val: 'no', label: copy.credentialsOptions.no },
                  ] as const
                ).map((opt) => {
                  const selected = credentials === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setCredentials(opt.val)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-brand-gold border-espresso text-ink font-semibold'
                          : 'bg-cream-canvas/60 border-border-warm text-ink hover:border-espresso/40'
                      }`}
                    >
                      <span className="leading-snug">{opt.label}</span>
                      <span
                        className={`material-symbols-outlined text-lg shrink-0 ${
                          selected ? 'text-espresso' : 'text-ink-muted/60'
                        }`}
                        aria-hidden="true"
                      >
                        {selected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sticky Footer View Result CTA */}
            <div className="px-4 py-3 border-t border-border-warm bg-surface shrink-0">
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-h-[48px] w-full rounded-xl bg-espresso hover:bg-espresso-dark text-white font-label text-sm font-bold flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <span>{copy.viewResultCta}</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  check_circle
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
