import { useEffect, useMemo, useState } from 'react';
import {
  LangCode,
  ProjectCategory,
  PROJECTS,
  resolveText,
  UI_COPY,
} from '../data/renovateData';
import { ConsensusInfographicSvg } from './ConsensusInfographicSvg';
import {
  InfoPopup,
  InfoTopic,
  MethodologicalDisclaimer,
  MultiColorRule,
  scrollInputIntoView,
  useLockBodyScroll,
} from './ui/BrandPrimitives';
import { BulletList } from '../utils/formatStructuredText';

interface ScienceHubViewProps {
  selectedLang: LangCode;
}

type ScienceSubTab = 'projects' | 'consensus';
type CategoryFilter = 'all' | ProjectCategory;

export function ScienceHubView({ selectedLang }: ScienceHubViewProps) {
  const [subTab, setSubTab] = useState<ScienceSubTab>('projects');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterSheetOpen, setFilterSheetOpen] = useState<boolean>(false);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [activeInfo, setActiveInfo] = useState<InfoTopic | null>(null);

  useLockBodyScroll(filterSheetOpen);

  const copy = UI_COPY[selectedLang];

  useEffect(() => {
    if (!filterSheetOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setFilterSheetOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filterSheetOpen]);

  const categoryLabels: Record<CategoryFilter, string> = {
    all: copy.filterAll,
    projects: copy.filterProjects,
    iso_standard: copy.filterIsoStandards,
    efsa_oecd: copy.filterEfsaOecd,
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: PROJECTS.length,
      projects: 0,
      iso_standard: 0,
      efsa_oecd: 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      const title = resolveText(p.title, selectedLang).toLowerCase();
      const focus = resolveText(p.focus, selectedLang).toLowerCase();
      const crops = resolveText(p.crops, selectedLang).toLowerCase();
      return (
        title.includes(q) ||
        focus.includes(q) ||
        crops.includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.period.toLowerCase().includes(q) ||
        p.entityName.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery, selectedLang]);

  function toggleExpanded(id: string) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const activeFilterCount = categoryFilter === 'all' ? 0 : 1;

  return (
    <div className="flex flex-col gap-3.5">
      <InfoPopup topic={activeInfo} lang={selectedLang} onClose={() => setActiveInfo(null)} />

      {/* Header */}
      <div className="flex flex-col gap-2">
        <div>
          <h1 className="font-headline text-xl text-navy tracking-tight leading-snug">
            {copy.scienceTitleSuffix}
          </h1>
          <p className="font-body text-xs text-ink-muted mt-0.5">{copy.scienceSubtitle}</p>
        </div>
        <MultiColorRule />
      </div>

      {/* Sleek Compact 2-Option Pill Toggle */}
      <div
        role="tablist"
        aria-label={copy.scienceTabsAria}
        className="grid grid-cols-2 p-1 rounded-xl bg-surface border border-border-warm gap-1 shadow-xs"
      >
        {(
          [
            { id: 'projects', label: copy.tabProjects },
            { id: 'consensus', label: copy.tabConsensusInfographic },
          ] as const
        ).map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg font-label text-xs font-semibold text-center transition-colors duration-150 cursor-pointer ${
                active
                  ? 'bg-espresso text-white shadow-xs'
                  : 'text-ink-muted hover:text-ink hover:bg-cream-canvas/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Part A (Default): Uniform Projects, ISO Standards & EFSA/OECD Cards */}
      {subTab === 'projects' && (
        <section className="flex flex-col gap-3" aria-label={copy.tabProjects}>
          {/* Slim Search + Filter Bar */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 min-w-0">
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
                placeholder={copy.projectSearchPlaceholder}
                aria-label={copy.projectSearchAria}
                className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl bg-surface border border-border-warm text-base text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-espresso shadow-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setFilterSheetOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={filterSheetOpen}
              className={`min-h-[44px] px-3 py-2 rounded-xl border font-label text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs ${
                activeFilterCount > 0
                  ? 'bg-espresso text-white border-espresso'
                  : 'bg-surface text-ink border-border-warm hover:border-espresso/50'
              }`}
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                filter_list
              </span>
              <span>{copy.filterButtonLabel}</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-brand-gold text-ink font-mono text-[11px] font-bold leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Uniform Expandable Cards */}
          {visibleProjects.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {visibleProjects.map((project) => {
                const isExpanded = expandedIds.includes(project.id);
                return (
                  <article
                    key={project.id}
                    className="rounded-xl bg-surface border border-border-warm p-3.5 flex flex-col gap-2 shadow-xs"
                  >
                    {/* Top Row: Category Pill + Acronym · Period */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-info-surface text-navy font-label text-xs font-semibold">
                        {categoryLabels[project.category]}
                      </span>
                      <span className="font-mono text-xs font-bold text-espresso">
                        {project.shortName} · {project.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-headline text-sm sm:text-base text-navy leading-snug">
                      {resolveText(project.title, selectedLang)}
                    </h2>

                    {/* Always-Visible Summary Lines: Focus & Crops */}
                    <div className="flex flex-col gap-1">
                      <p className="font-body text-xs text-ink-muted leading-snug">
                        <strong className="font-label text-ink">{copy.projectFocusLabel}:</strong>{' '}
                        {resolveText(project.focus, selectedLang)}
                      </p>
                      <p className="font-body text-xs text-ink-muted leading-snug">
                        <strong className="font-label text-ink">{copy.projectCropsLabel}:</strong>{' '}
                        {resolveText(project.crops, selectedLang)}
                      </p>
                    </div>

                    {/* Expandable Details: Context-Aware Entity Role & Published Findings */}
                    {isExpanded && (
                      <div className="rounded-lg bg-cream-canvas px-3 py-2.5 border border-border-warm flex flex-col gap-2">
                        <p className="font-body text-xs text-ink leading-snug">
                          <strong className="font-label font-bold text-ink">
                            {copy.projectEntityLabels[project.entityRole]}:
                          </strong>{' '}
                          <span className="text-ink-muted">{project.entityName}</span>
                        </p>

                        <div className="flex flex-col gap-1 pt-1 border-t border-border-warm">
                          <span className="font-label text-xs font-bold text-ink">
                            {copy.projectFindingsLabel}:
                          </span>
                          {project.publishedFindings.length > 0 ? (
                            <BulletList
                              items={project.publishedFindings.map((finding) =>
                                resolveText(finding, selectedLang)
                              )}
                            />
                          ) : (
                            <p className="font-body text-xs text-ink-muted leading-relaxed">
                              {copy.projectFindingsPendingNote}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Row: Compact 2-Column Details Toggle + Official Source CTA */}
                    <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-border-warm">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpanded(project.id)}
                        className={`min-h-[40px] py-2 px-2.5 rounded-lg bg-cream-canvas border border-border-warm hover:border-espresso/40 text-espresso font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center cursor-pointer transition-colors ${
                          project.doiOrUrl ? '' : 'col-span-2'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-[14px] shrink-0"
                          aria-hidden="true"
                        >
                          {isExpanded ? 'expand_less' : 'expand_more'}
                        </span>
                        <span>
                          {isExpanded ? copy.projectDetailsCollapse : copy.projectDetailsExpand}
                        </span>
                      </button>

                      {project.doiOrUrl && (
                        <a
                          href={project.doiOrUrl}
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
                          <span>{copy.projectOpenSourceCta}</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-surface border border-border-warm p-4 text-center font-body text-xs text-ink-muted">
              {copy.noProjectsMatch}
            </div>
          )}
        </section>
      )}

      {/* Part B: Static Annotated Consensus Infographic */}
      {subTab === 'consensus' && (
        <section className="bg-surface rounded-xl border border-border-warm p-4 flex flex-col gap-3.5 shadow-xs">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-base text-navy leading-snug">
              {copy.infographicTitle}
            </h2>
            <p className="font-body text-xs text-ink-muted leading-relaxed">
              {copy.infographicLead}
            </p>
          </div>

          <ConsensusInfographicSvg
            selectedLang={selectedLang}
            onSelectTopic={setActiveInfo}
          />

          <MethodologicalDisclaimer
            title={copy.infographicDisclaimerTitle}
            body={copy.infographicDisclaimerBody}
          />
        </section>
      )}

      {/* Bottom Sheet Category Filter */}
      {filterSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-sheet-title"
          onClick={() => setFilterSheetOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[82dvh] rounded-t-2xl sm:rounded-2xl bg-surface text-ink border-t sm:border border-border-warm shadow-2xl flex flex-col overflow-hidden overscroll-contain pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 pt-2.5 pb-3 border-b border-border-warm flex flex-col gap-2 shrink-0">
              <div
                className="w-10 h-1 rounded-full bg-border-strong mx-auto"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="filter-sheet-title"
                  className="font-headline text-base text-navy leading-snug"
                >
                  {copy.sheetFilterProjectsTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  aria-label={copy.closeFilterSheetAria}
                  className="w-9 h-9 rounded-full bg-cream-canvas border border-border-warm flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 flex flex-col gap-2" role="radiogroup">
              {(
                [
                  'all',
                  'projects',
                  'iso_standard',
                  'efsa_oecd',
                ] as const
              ).map((catId) => {
                const selected = categoryFilter === catId;
                return (
                  <button
                    key={catId}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setCategoryFilter(catId);
                      setFilterSheetOpen(false);
                    }}
                    className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-brand-gold border-espresso text-ink font-bold'
                        : 'bg-cream-canvas/60 border-border-warm text-ink hover:border-espresso/40'
                    }`}
                  >
                    <span className="font-label text-sm font-semibold">
                      {categoryLabels[catId]}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        ({categoryCounts[catId]})
                      </span>
                      {selected && (
                        <span
                          className="material-symbols-outlined text-lg text-espresso"
                          aria-hidden="true"
                        >
                          check
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
