import { useEffect, useState } from 'react';
import { HubTab, LangCode, ScreenId, UI_COPY } from '../data/renovateData';

interface BottomNavProps {
  activeScreen: ScreenId;
  onSelectTab: (tab: HubTab) => void;
  selectedLang: LangCode;
}

export function BottomNav({
  activeScreen,
  onSelectTab,
  selectedLang,
}: BottomNavProps) {
  const copy = UI_COPY[selectedLang];
  const [hideForKeyboardOrModal, setHideForKeyboardOrModal] = useState(false);

  useEffect(() => {
    const baselineHeight = window.innerHeight;
    let blurTimer: number | undefined;

    const isTextInput = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const isMobileViewport = () =>
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 640;

    const syncVisibility = () => {
      const vv = window.visualViewport;
      const viewportShrunk = vv
        ? window.innerHeight - vv.height > 140 || baselineHeight - vv.height > 150
        : false;
      const inputActive = isMobileViewport() && isTextInput(document.activeElement);
      const modalOpen = Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
      setHideForKeyboardOrModal(viewportShrunk || inputActive || modalOpen);
    };

    const handleFocusIn = () => {
      if (blurTimer) window.clearTimeout(blurTimer);
      syncVisibility();
    };

    const handleFocusOut = () => {
      if (blurTimer) window.clearTimeout(blurTimer);
      blurTimer = window.setTimeout(syncVisibility, 120);
    };

    const observer = new MutationObserver(syncVisibility);
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    window.visualViewport?.addEventListener('resize', syncVisibility);

    syncVisibility();

    return () => {
      if (blurTimer) window.clearTimeout(blurTimer);
      observer.disconnect();
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      window.visualViewport?.removeEventListener('resize', syncVisibility);
    };
  }, []);

  const items: { id: HubTab; icon: string; label: string }[] = [
    { id: 'law-observatory', icon: 'balance', label: copy.navEuLaw },
    { id: 'prerequisite-check', icon: 'fact_check', label: copy.navPrerequisite },
    { id: 'science-hub', icon: 'science', label: copy.navScience },
    { id: 'videos-checklist', icon: 'menu_book', label: copy.navVideos },
  ];

  return (
    <nav
      aria-label={copy.navAria}
      aria-hidden={hideForKeyboardOrModal}
      className={`fixed bottom-0 inset-x-0 z-40 pointer-events-none ${
        hideForKeyboardOrModal ? 'hidden' : ''
      }`}
    >
      <div className="max-w-md mx-auto bg-surface/95 backdrop-blur-md border-t border-border-warm border-x sm:border-x-border-warm shadow-sm pointer-events-auto pb-[env(safe-area-inset-bottom)]">
        <div className="px-1.5 h-16 grid grid-cols-4 items-center gap-1">
          {items.map((item) => {
            const isCurrent = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 px-1 transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso ${
                  isCurrent
                    ? 'text-espresso bg-brand-amber-tint font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3 h-[3px] bg-brand-gold rounded-b-full"
                  />
                )}
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={isCurrent ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-[11px] leading-[1.15] text-center whitespace-normal">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
