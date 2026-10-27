import { ScriptOnce } from '@tanstack/react-router';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';

export type Theme = 'dark' | 'light' | 'system';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | null>(null);

const THEME_CHANGE_EVENT = 'portfolio:theme-change';

function subscribeToHydration() {
  return () => {};
}

const getHydratedOnClient = () => true;
const getHydratedOnServer = () => false;

function subscribeToTheme(storageKey: string, onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === storageKey) {
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

function readStoredTheme(storageKey: string, defaultTheme: Theme): Theme {
  const stored = window.localStorage.getItem(storageKey);

  // "auto" was the value used before switching to the shadcn "system" naming.
  if (stored === 'auto') {
    return 'system';
  }

  return isTheme(stored) ? stored : defaultTheme;
}

function getThemeScript(storageKey: string, defaultTheme: Theme) {
  const key = JSON.stringify(storageKey);
  const fallback = JSON.stringify(defaultTheme);

  return `(function(){try{var t=localStorage.getItem(${key});if(t==='auto'){t='system'}if(t!=='light'&&t!=='dark'&&t!=='system'){t=${fallback}}var d=matchMedia('(prefers-color-scheme: dark)').matches;var r=t==='system'?(d?'dark':'light'):t;var e=document.documentElement;e.classList.add(r);e.style.colorScheme=r}catch(e){}})();`;
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  // Brings the global crossfade (styles.css) online for this flip so every
  // surface settles together, then releases it once the 150ms has passed.
  root.classList.add('theme-switching');

  root.classList.remove('light', 'dark');

  const resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  root.classList.add(resolved);
  root.style.colorScheme = resolved;

  window.clearTimeout(clearTimer);
  clearTimer = window.setTimeout(() => root.classList.remove('theme-switching'), 200);
}

let clearTimer = 0;

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'theme',
}: ThemeProviderProps) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeToTheme(storageKey, onStoreChange),
    [storageKey],
  );

  const theme = useSyncExternalStore(
    subscribe,
    () => readStoredTheme(storageKey, defaultTheme),
    () => defaultTheme,
  );

  // `useSyncExternalStore` returns the server snapshot during hydration, then
  // re-renders with the client snapshot. This flag keeps effects from applying
  // the server theme before hydration has finished.
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedOnClient,
    getHydratedOnServer,
  );

  useEffect(() => {
    if (window.localStorage.getItem(storageKey) === 'auto') {
      window.localStorage.setItem(storageKey, 'system');
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    applyTheme(theme);
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated || theme !== 'system') {
      return;
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');

    media.addEventListener('change', onChange);
    return () => {
      media.removeEventListener('change', onChange);
    };
  }, [theme, hydrated]);

  const setTheme = useCallback(
    (next: Theme) => {
      window.localStorage.setItem(storageKey, next);
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    },
    [storageKey],
  );

  return (
    <ThemeProviderContext value={{ theme, setTheme }}>
      <ScriptOnce>{getThemeScript(storageKey, defaultTheme)}</ScriptOnce>
      {children}
    </ThemeProviderContext>
  );
}

export function useTheme() {
  const context = useContext(ThemeProviderContext);

  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
