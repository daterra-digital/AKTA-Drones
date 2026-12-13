import { useEffect, useState } from 'react';
import {
  AKTA_EVENTS,
  BRIEFING_VIDEOS,
  CHECKLIST_ITEMS,
  ChecklistCategory,
  FAQS,
  GLOSSARY_TERMS,
  LangCode,
  MicroVideoRecord,
  resolveText,
  UI_COPY,
} from '../data/renovateData';
import {
  AccordionCard,
  InfoPopup,
  InfoTopic,
  InfoTriggerButton,
  MultiColorRule,
  useLockBodyScroll,
} from './ui/BrandPrimitives';
import { BulletList, StructuredText } from '../utils/formatStructuredText';

interface VideosChecklistViewProps {
  selectedLang: LangCode;
}

const STORAGE_KEY = 'renovate_pocket_checks_v2';

type Tab4Section = 'briefings' | 'checklist' | 'faq' | 'glossary';

function toYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return `https://www.youtube-nocookie.com${parsed.pathname}`;
      }
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function VideosChecklistView({ selectedLang }: VideosChecklistViewProps) {
  const [subTab, setSubTab] = useState<Tab4Section>('briefings');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [openGroup, setOpenGroup] = useState<ChecklistCategory | null>('legal_label');
  const [openEventIds, setOpenEventIds] = useState<string[]>([]);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [modalVideo, setModalVideo] = useState<MicroVideoRecord | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [activeInfo, setActiveInfo] = useState<InfoTopic | null>(null);

  function toggleEvent(id: string) {
    setOpenEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  useLockBodyScroll(Boolean(modalVideo));

  const copy = UI_COPY[selectedLang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  useEffect(() => {
    if (!modalVideo) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setModalVideo(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalVideo]);

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function resetChecklist() {
    setCheckedIds([]);
  }

  const completedCount = checkedIds.length;
  const totalCount = CHECKLIST_ITEMS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);
  const allComplete = completedCount === totalCount;

  const groupCategories: ChecklistCategory[] = [
    'legal_label',
    'aviation_geozones',
    'safety_weather',
  ];

  const modalEmbedUrl = modalVideo ? toYouTubeEmbedUrl(modalVideo.videoUrl) : null;

  return (
    <div className="flex flex-col gap-3.5">
      <InfoPopup topic={activeInfo} lang={selectedLang} onClose={() => setActiveInfo(null)} />

      {/* Clean Header — No Checklist Progress Counter Here */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="font-headline text-xl text-navy tracking-tight leading-snug">
              {copy.videosTitleSuffix}
            </h1>
            <p className="font-body text-xs text-ink-muted mt-0.5">
              {copy.videosHeaderSubtitle}
            </p>
          </div>
          <InfoTriggerButton
            label={copy.checklistGuideAria}
            lang={selectedLang}
            onClick={() => setActiveInfo(copy.checklistInfo)}
          />
        </div>
        <MultiColorRule />
      </div>

      {/* 4 Clean Sub-Tabs (Single Horizontal Bar, Zero Wrapping) */}
      <div
        role="tablist"
        aria-label={copy.videosTabsAria}
        className="flex items-center p-1 rounded-xl bg-surface border border-border-warm gap-1 shadow-xs"
      >
        {(
          [
            { id: 'briefings', label: copy.tabBriefings },
            { id: 'checklist', label: copy.tabChecklist },
            { id: 'faq', label: copy.tabFaq },
            { id: 'glossary', label: copy.tabGlossary },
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
              className={`flex-auto min-h-[38px] px-2 py-1.5 rounded-lg font-label text-xs font-semibold whitespace-nowrap text-center transition-colors duration-150 cursor-pointer ${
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

      {/* Section 1: Media (Featured RENOVATE Events + 4 Educational Micro-Videos) */}
      {subTab === 'briefings' && (
        <section className="flex flex-col gap-3.5" aria-label={copy.tabBriefings}>
          {/* Featured RENOVATE Field & Policy Events */}
          <div className="flex flex-col gap-2">
            <h2 className="font-label text-xs font-bold text-ink-muted px-0.5">
              {copy.mediaEventsHeading}
            </h2>
            {AKTA_EVENTS.map((evt) => {
              const isEventOpen = openEventIds.includes(evt.id);
              const websiteUrl =
                selectedLang === 'pt-PT' ? evt.websiteUrlPt : evt.websiteUrlEn;
              const reportUrl =
                selectedLang === 'pt-PT' ? evt.reportUrlPt : evt.reportUrlEn;
              const resolvedReportUrl = reportUrl
                ? /^https?:\/\//i.test(reportUrl)
                  ? reportUrl
                  : `${import.meta.env.BASE_URL}${reportUrl.replace(/^\//, '')}`
                : '';
              const highlightItems = evt.reportHighlights.map((item) =>
                resolveText(item, selectedLang)
              );

              return (
                <article
                  key={evt.id}
                  className="rounded-xl bg-surface border border-border-warm p-4 flex flex-col gap-2.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-brand-amber-tint border border-brand-gold/70 text-espresso font-label text-xs font-bold">
                      {resolveText(evt.badge, selectedLang)}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {resolveText(evt.locationMeta, selectedLang)}
                    </span>
                  </div>

                  <h3 className="font-headline text-base text-navy leading-snug">
                    {resolveText(evt.title, selectedLang)}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {resolveText(evt.summary, selectedLang)}
                  </p>

                  {/* Progressive Accordion: Key Findings & Report Summary */}
                  <div className="rounded-lg border border-border-warm bg-cream-canvas/80 overflow-hidden transition-colors">
                    <button
                      type="button"
                      aria-expanded={isEventOpen}
                      onClick={() => toggleEvent(evt.id)}
                      className="w-full min-h-[42px] px-3 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer hover:bg-cream-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                    >
                      <span className="font-label text-xs sm:text-sm font-semibold text-navy leading-snug">
                        {copy.eventReportSummaryTitle}
                      </span>
                      <span
                        className={`material-symbols-outlined text-lg text-espresso shrink-0 transition-transform duration-150 ${
                          isEventOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isEventOpen && (
                      <div className="px-3 pb-2.5 pt-2 border-t border-border-warm/80 bg-surface/65">
                        <BulletList items={highlightItems} />
                      </div>
                    )}
                  </div>

                  {/* Compact 2-Column External Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    {websiteUrl && (
                      <a
                        href={websiteUrl}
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
                        <span>{copy.eventWebsiteCta}</span>
                      </a>
                    )}

                    {evt.videoUrl && (
                      <a
                        href={evt.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] py-2 px-2.5 rounded-lg bg-cream-canvas border border-border-warm hover:border-espresso text-espresso font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-[14px] shrink-0"
                          aria-hidden="true"
                        >
                          play_circle
                        </span>
                        <span>{copy.eventVideoCta}</span>
                      </a>
                    )}

                    {resolvedReportUrl && (
                      <a
                        href={resolvedReportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-2 min-h-[40px] py-2 px-2.5 rounded-lg bg-surface border border-border-warm hover:border-navy text-navy font-label text-xs font-medium leading-tight inline-flex items-center justify-center gap-1.5 text-center transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-[14px] shrink-0"
                          aria-hidden="true"
                        >
                          description
                        </span>
                        <span>{copy.eventReportPdfCta}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4 Compact Educational Micro-Video Cards */}
          <div className="flex flex-col gap-2">
            <h2 className="font-label text-xs font-bold text-ink-muted px-0.5">
              {copy.mediaVideosHeading}
            </h2>
            {BRIEFING_VIDEOS.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => {
                  setModalVideo(vid);
                  setActiveChapterIdx(0);
                }}
                className="w-full text-left rounded-xl bg-surface border border-border-warm hover:border-espresso/50 p-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors duration-150 shadow-xs"
              >
                <span className="w-10 h-10 rounded-xl bg-brand-gold/90 text-ink flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    {vid.videoUrl ? 'play_circle' : 'play_arrow'}
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-espresso">
                      0{idx + 1} · {copy.videoTagLabels[vid.topicTag]}
                    </span>
                    <span className="tabular-nums text-ink-muted shrink-0">
                      {vid.durationMmSs}
                    </span>
                  </div>
                  <h3 className="font-title text-sm font-semibold text-navy leading-snug mt-0.5">
                    {resolveText(vid.title, selectedLang)}
                  </h3>
                </div>

                <span
                  className="material-symbols-outlined text-lg text-ink-muted shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: 1-Screen Legal & Safety Pocket Checklist (Progress Shown Exclusively Here) */}
      {subTab === 'checklist' && (
        <section className="flex flex-col gap-2.5" aria-label={copy.tabChecklist}>
          <div className="flex items-center justify-between gap-3 bg-surface rounded-xl border border-border-warm px-3.5 py-2.5 shadow-xs">
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-label">
                <span className="font-semibold text-ink">
                  {allComplete ? copy.readyForDispatch : copy.dispatchReadiness}
                </span>
                <span className="font-mono text-ink-muted tabular-nums">
                  {completedCount} / {totalCount} {copy.verifiedProgressTemplate} ({progressPct}%)
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div
                  className="h-full bg-espresso transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={resetChecklist}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-espresso text-espresso hover:bg-espresso hover:text-white font-label text-xs font-bold cursor-pointer transition-colors shrink-0"
            >
              {copy.resetBtn}
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {groupCategories.map((cat) => {
              const groupInfo = copy.checklistGroups[cat];
              const items = CHECKLIST_ITEMS.filter((i) => i.category === cat);
              const groupDone = items.filter((i) => checkedIds.includes(i.id)).length;
              return (
                <AccordionCard
                  key={cat}
                  title={groupInfo.label}
                  summary={groupInfo.tip}
                  meta={`${groupDone}/${items.length} ${copy.verifiedUnit}`}
                  lang={selectedLang}
                  badge={
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-xs font-bold ${
                        groupDone === items.length
                          ? 'bg-positive-surface text-on-positive'
                          : 'bg-brand-amber-tint text-on-warning'
                      }`}
                    >
                      {groupDone === items.length ? copy.groupReady : copy.groupPending}
                    </span>
                  }
                  isOpen={openGroup === cat}
                  onToggle={() => setOpenGroup((prev) => (prev === cat ? null : cat))}
                >
                  <div className="flex flex-col gap-2">
                    {items.map((item) => {
                      const checked = checkedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleItem(item.id)}
                          className={`w-full text-left rounded-lg p-2.5 border flex items-start gap-2.5 transition-colors duration-150 cursor-pointer ${
                            checked
                              ? 'bg-positive-surface/75 border-positive'
                              : 'bg-cream-canvas border-border-warm hover:border-espresso/40'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-xl shrink-0 mt-0.5 ${
                              checked ? 'text-on-positive' : 'text-ink-muted'
                            }`}
                            style={checked ? { fontVariationSettings: "'FILL' 1" } : undefined}
                            aria-hidden="true"
                          >
                            {checked ? 'check_box' : 'check_box_outline_blank'}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <span className="font-title text-xs sm:text-sm font-semibold text-ink leading-snug">
                                {resolveText(item.title, selectedLang)}
                              </span>
                              <span className="font-mono text-xs text-navy font-semibold">
                                {item.refCode}
                              </span>
                            </div>
                            <p className="font-body text-xs text-ink-muted mt-0.5 leading-snug">
                              {resolveText(item.detail, selectedLang)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </AccordionCard>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 3: Sleek Single-Column FAQ Accordion */}
      {subTab === 'faq' && (
        <section className="flex flex-col gap-2.5" aria-label={copy.tabFaq}>
          <p className="font-body text-xs text-ink-muted">{copy.faqLead}</p>
          <div className="flex flex-col gap-2">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border transition-colors duration-150 ${
                    isOpen
                      ? 'bg-surface border-espresso/45 shadow-sm'
                      : 'bg-surface border-border-warm hover:border-espresso/40'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))}
                    className="w-full px-4 py-3 flex items-start justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 flex flex-col gap-1">
                      <span className="inline-flex self-start px-2 py-0.5 rounded-md bg-info-surface text-navy font-label text-xs font-semibold">
                        {copy.faqCategoryLabels[faq.category]}
                      </span>
                      <span className="font-title text-sm font-semibold text-ink leading-snug">
                        {resolveText(faq.question, selectedLang)}
                      </span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-espresso text-white border-espresso'
                          : 'bg-cream-canvas text-espresso border-border-warm'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {isOpen ? 'remove' : 'add'}
                      </span>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-2.5 border-t border-border-warm flex flex-col gap-2.5">
                      <StructuredText
                        text={resolveText(faq.answer, selectedLang)}
                        mode="faq"
                        lang={selectedLang}
                      />
                      {faq.sourceRef && (
                        <div className="flex items-start gap-1.5 text-xs text-ink-muted">
                          <span
                            className="material-symbols-outlined text-sm shrink-0 mt-0.5"
                            aria-hidden="true"
                          >
                            menu_book
                          </span>
                          <span className="font-mono leading-snug">{faq.sourceRef}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 4: Compact Clickable 2-Column Glossary */}
      {subTab === 'glossary' && (
        <section className="flex flex-col gap-2.5" aria-label={copy.tabGlossary}>
          <p className="font-body text-xs text-ink-muted">
            {copy.glossaryLead} <span className="font-label text-[11px] font-semibold text-navy">(ISO 5681)</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {GLOSSARY_TERMS.map((term) => {
              const title = resolveText(term.title, selectedLang);
              const summary = resolveText(term.summary, selectedLang);
              const meta = copy.glossaryTermMeta[term.id];
              const displayCode = meta?.code ?? term.code;
              const popupTitle =
                meta && title.toLowerCase().includes(displayCode.toLowerCase())
                  ? title
                  : `${displayCode} — ${title}`;
              return (
                <button
                  key={term.id}
                  type="button"
                  onClick={() =>
                    setActiveInfo({
                      subtitle: meta?.subtitle ?? term.refCode,
                      title: popupTitle,
                      explanation: summary,
                      sourceRef: term.refCode,
                    })
                  }
                  className="text-left rounded-xl bg-surface border border-border-warm hover:border-espresso/50 hover:bg-brand-amber-tint/50 p-3 flex flex-col justify-between gap-1.5 cursor-pointer transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-bold text-navy">{displayCode}</span>
                    <span
                      className="material-symbols-outlined text-base text-espresso"
                      aria-hidden="true"
                    >
                      info
                    </span>
                  </div>
                  <span className="font-body text-xs text-ink-muted leading-snug">{title}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Bottom Sheet / Modal Video Player */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-player-title"
          onClick={() => setModalVideo(null)}
        >
          <div
            className="w-full max-w-md max-h-[82dvh] rounded-t-2xl sm:rounded-2xl bg-surface text-ink border-t sm:border border-border-warm shadow-2xl flex flex-col overflow-hidden overscroll-contain pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 pt-2.5 pb-3 border-b border-border-warm flex flex-col gap-2 shrink-0 bg-surface">
              <div
                className="w-10 h-1 rounded-full bg-border-strong mx-auto"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-espresso font-bold block">
                    {copy.videoTagLabels[modalVideo.topicTag]} · {copy.videoRuntimeLabel}:{' '}
                    {modalVideo.durationMmSs}
                  </span>
                  <h2
                    id="video-player-title"
                    className="font-headline text-base text-navy leading-snug mt-0.5"
                  >
                    {resolveText(modalVideo.title, selectedLang)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setModalVideo(null)}
                  aria-label={copy.closeVideoSheetAria}
                  className="w-9 h-9 rounded-full bg-cream-canvas border border-border-warm flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {modalVideo.videoUrl ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-positive-surface text-on-positive font-label text-xs font-bold">
                    <span className="material-symbols-outlined text-xs" aria-hidden="true">
                      play_circle
                    </span>
                    <span>{copy.videoPublishedBadge}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-warning-surface border border-brand-gold/60 text-on-warning font-label text-xs font-bold">
                    <span className="material-symbols-outlined text-xs" aria-hidden="true">
                      movie_edit
                    </span>
                    <span>{copy.videoProductionBadge}</span>
                  </span>
                )}
              </div>

              {modalEmbedUrl ? (
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-border-warm bg-ink">
                  <iframe
                    src={modalEmbedUrl}
                    title={resolveText(modalVideo.title, selectedLang)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : modalVideo.videoUrl ? (
                <video
                  src={modalVideo.videoUrl}
                  controls
                  className="w-full rounded-xl border border-border-warm bg-ink"
                />
              ) : null}

              <p className="font-body text-xs sm:text-sm text-ink-muted leading-relaxed">
                {resolveText(modalVideo.summary, selectedLang)}
              </p>

              {/* Chapters */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold text-ink-muted">
                  {copy.videoChaptersTitle}
                </span>
                {modalVideo.chapters.map((chap, idx) => {
                  const isChapActive = idx === activeChapterIdx;
                  return (
                    <button
                      key={chap.timestampMmSs}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`text-left rounded-lg px-3 py-2 border flex items-center justify-between gap-2 cursor-pointer transition-colors duration-150 ${
                        isChapActive
                          ? 'bg-info-surface border-info-border text-ink'
                          : 'bg-cream-canvas border-border-warm text-ink hover:border-espresso/40'
                      }`}
                    >
                      <span className="font-label text-xs font-semibold">
                        {resolveText(chap.label, selectedLang)}
                      </span>
                      <span className="font-mono text-xs font-bold text-navy tabular-nums shrink-0">
                        {chap.timestampMmSs}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 9-Locale Subtitle Badges */}
              <div className="flex flex-col gap-1.5 pt-1">
                <span className="font-label text-xs font-bold text-ink-muted">
                  {copy.videoSubtitlesLabel} ({modalVideo.availableSubtitleLocales.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {modalVideo.availableSubtitleLocales.map((loc) => (
                    <span
                      key={loc}
                      className={`px-2 py-0.5 rounded-md font-mono text-xs font-semibold border ${
                        loc === selectedLang
                          ? 'bg-brand-gold text-ink border-espresso/40'
                          : 'bg-cream-canvas text-ink-muted border-border-warm'
                      }`}
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
