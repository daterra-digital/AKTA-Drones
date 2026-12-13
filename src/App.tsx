import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LawObservatoryView } from './components/LawObservatoryView';
import { PrerequisiteCheckView } from './components/PrerequisiteCheckView';
import { ScienceHubView } from './components/ScienceHubView';
import { VideosChecklistView } from './components/VideosChecklistView';
import { WelcomeView } from './components/WelcomeView';
import { LangCode, ScreenId } from './data/renovateData';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('welcome');
  const [selectedLang, setSelectedLang] = useState<LangCode>('en-GB');
  const [lawCountryCode, setLawCountryCode] = useState<string>('EU');
  const [hasManualLawCountry, setHasManualLawCountry] = useState<boolean>(false);
  const [prerequisiteCountry, setPrerequisiteCountry] = useState<string>('PT');
  const [hasManualPrereqCountry, setHasManualPrereqCountry] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = selectedLang;
  }, [selectedLang]);

  function handleSelectLang(lang: LangCode) {
    setSelectedLang(lang);
    if (!hasManualLawCountry) {
      setLawCountryCode('EU');
    }
    if (!hasManualPrereqCountry) {
      setPrerequisiteCountry('PT');
    }
  }

  function handleSelectScreen(screen: ScreenId) {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleLawCountryChange(code: string) {
    setLawCountryCode(code);
    setHasManualLawCountry(true);
  }

  function handlePrereqCountryChange(code: string) {
    setPrerequisiteCountry(code);
    setHasManualPrereqCountry(true);
  }

  function handleInspectCountryPrerequisite(countryCode: string) {
    setPrerequisiteCountry(countryCode && countryCode !== 'EU' ? countryCode : 'PT');
    setHasManualPrereqCountry(true);
    setActiveScreen('prerequisite-check');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-dvh bg-surface-warm/60 text-ink">
      <div className="min-h-dvh max-w-md mx-auto flex flex-col justify-between bg-cream-canvas sm:border-x sm:border-border-warm sm:shadow-sm pb-24">
        <Header
          onSelectScreen={handleSelectScreen}
          selectedLang={selectedLang}
          onSelectLang={handleSelectLang}
        />

        <main className="flex-1 w-full px-4 py-4 flex flex-col gap-5">
          {activeScreen === 'welcome' && (
            <WelcomeView
              selectedLang={selectedLang}
              onSelectLang={handleSelectLang}
              onNavigate={handleSelectScreen}
            />
          )}
          {activeScreen === 'law-observatory' && (
            <LawObservatoryView
              selectedLang={selectedLang}
              selectedCountryCode={lawCountryCode}
              onSelectCountryCode={handleLawCountryChange}
              onInspectCountryPrerequisite={handleInspectCountryPrerequisite}
            />
          )}
          {activeScreen === 'prerequisite-check' && (
            <PrerequisiteCheckView
              selectedLang={selectedLang}
              countryCode={prerequisiteCountry}
              onSelectCountryCode={handlePrereqCountryChange}
            />
          )}
          {activeScreen === 'science-hub' && (
            <ScienceHubView selectedLang={selectedLang} />
          )}
          {activeScreen === 'videos-checklist' && (
            <VideosChecklistView selectedLang={selectedLang} />
          )}

          <Footer selectedLang={selectedLang} />
        </main>

        <BottomNav
          activeScreen={activeScreen}
          onSelectTab={handleSelectScreen}
          selectedLang={selectedLang}
        />
      </div>
    </div>
  );
}
