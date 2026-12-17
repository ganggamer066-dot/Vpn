import { useEffect, useState } from 'react';
import { AppScreen, LanguageCode, VpnServer } from './types/vpn';
import { INITIAL_SERVERS } from './data/servers';
import { translations } from './data/translations';
import { LoginScreen } from './components/LoginScreen';
import { MainScreen } from './components/MainScreen';
import { PremiumScreen } from './components/PremiumScreen';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.LOGIN);
  const [isPremium, setIsPremium] = useState(false);
  const [servers, setServers] = useState<VpnServer[]>(INITIAL_SERVERS);
  const [language, setLanguage] = useState<LanguageCode>(
    () => (localStorage.getItem('appLang') as LanguageCode) || 'en'
  );
  const [systemTheme, setSystemTheme] = useState<boolean>(
    () => localStorage.getItem('systemTheme') === 'true'
  );

  useEffect(() => {
    const applyTheme = () => {
      const root = document.documentElement;
      if (systemTheme) {
        const prefersLight =
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: light)').matches;
        if (prefersLight) {
          root.classList.remove('dark');
        } else {
          root.classList.add('dark');
        }
      } else {
        root.classList.add('dark');
      }
    };

    applyTheme();

    const media = window.matchMedia?.('(prefers-color-scheme: light)');
    const listener = () => {
      if (systemTheme) applyTheme();
    };
    media?.addEventListener('change', listener);
    return () => media?.removeEventListener('change', listener);
  }, [systemTheme]);

  const handleChangeLanguage = (lang: LanguageCode) => {
    setLanguage(lang);
    localStorage.setItem('appLang', lang);
  };

  const handleToggleSystemTheme = (enabled: boolean) => {
    setSystemTheme(enabled);
    localStorage.setItem('systemTheme', String(enabled));
  };

  const t = translations[language] ?? translations.en;

  if (currentScreen === AppScreen.LOGIN) {
    return (
      <LoginScreen
        t={t}
        onLoginSuccess={() => setCurrentScreen(AppScreen.MAIN)}
      />
    );
  }

  if (currentScreen === AppScreen.PREMIUM) {
    return (
      <PremiumScreen
        t={t}
        onBack={() => setCurrentScreen(AppScreen.MAIN)}
        onUpgrade={() => {
          setIsPremium(true);
          setCurrentScreen(AppScreen.MAIN);
        }}
      />
    );
  }

  return (
    <MainScreen
      t={t}
      language={language}
      onChangeLanguage={handleChangeLanguage}
      isPremium={isPremium}
      onNavigateToPremium={() => setCurrentScreen(AppScreen.PREMIUM)}
      servers={servers}
      setServers={setServers}
      systemTheme={systemTheme}
      onToggleSystemTheme={handleToggleSystemTheme}
    />
  );
}

export default App;
