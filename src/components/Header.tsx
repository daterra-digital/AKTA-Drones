import { useEffect, useRef, useState } from 'react';
import {
  LangCode,
  PARTNER_LANGUAGES,
  ScreenId,
  UI_COPY,
} from '../data/renovateData';

interface HeaderProps {
  onSelectScreen: (screen: ScreenId) => void;
  selectedLang: LangCode;
  onSelectLang: (code: LangCode) => void;
}

export function Header({
  onSelectScreen,
  selectedLang,
  onSelectLang,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[selectedLang];
  const currentLangObj =
    PARTNER_LANGUAGES.find((l) => l.code === selectedLang) ?? PARTNER_LANGUAGES[0];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-brand-gold border-b border-brand-gold-deep/60">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Official Unmodified RENOVATE Horizontal Lockup (Returns to Screen 0) */}
        <button
          type="button"
          onClick={() => onSelectScreen('welcome')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded-lg py-1"
          aria-label={copy.brandHomeAria}
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/renovate-icon.png`}
            alt=""
            aria-hidden="true"
            className="h-7 sm:h-8 w-auto object-contain shrink-0"
          />
          <img
            src={`${import.meta.env.BASE_URL}assets/renovate-text.png`}
            alt="RENOVATE"
            className="h-3.5 sm:h-4 w-auto object-contain shrink-0"
          />
        </button>

        {/* Custom Light Language Switcher Dropdown */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            type="button"
            id="lang-dropdown-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            aria-label={copy.selectLanguageAria}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-surface/95 border border-espresso/20 hover:border-espresso text-ink font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
          >
            <span
              className="material-symbols-outlined text-base text-espresso"
              aria-hidden="true"
            >
              language
            </span>
            <span className="font-mono tabular-nums">{currentLangObj.shortTag}</span>
            <span
              className={`material-symbols-outlined text-base text-espresso transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label={copy.partnerLanguagesLabel}
              className="absolute right-0 mt-2 w-52 rounded-xl bg-surface text-ink border border-border-warm shadow-lg py-1.5 z-50"
            >
              {PARTNER_LANGUAGES.map((item) => {
                const isSelected = item.code === selectedLang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectLang(item.code);
                      setMenuOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 flex items-center justify-between gap-2 text-xs transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-gold text-ink font-semibold'
                        : 'text-ink hover:bg-cream-canvas'
                    }`}
                  >
                    <span className="font-mono font-semibold">{item.shortTag}</span>
                    <span className="text-ink-muted">{item.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
