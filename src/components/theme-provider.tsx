import { ScriptOnce } from '@tanstack/react-router';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';

export type Theme = 'dark' | 'light';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme, origin?: ThemeOrigin) => void;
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
  return value === 'light' || value === 'dark';
}

function readStoredTheme(storageKey: string, defaultTheme: Theme): Theme {
  const stored = window.localStorage.getItem(storageKey);

  // Legacy automatic modes intentionally collapse to the dark default.
  if (stored === 'auto' || stored === 'system') {
    return 'dark';
  }

  return isTheme(stored) ? stored : defaultTheme;
}

// Click point the ripple expands from (viewport coordinates).
type ThemeOrigin = { x: number; y: number };

function getThemeScript(storageKey: string, defaultTheme: Theme) {
  const key = JSON.stringify(storageKey);
  const fallback = JSON.stringify(defaultTheme);

  return `(function(){try{var t=localStorage.getItem(${key});if(t==='auto'||t==='system'){t='dark'}if(t!=='light'&&t!=='dark'){t=${fallback}}var e=document.documentElement;e.classList.add(t);e.style.colorScheme=t}catch(e){}})();`;
}

function applyTheme(theme: Theme, crossfade = true) {
  const root = document.documentElement;

  // In the VT path the ripple composites the transition, so the CSS crossfade
  // must stay off; it only accompanies the plain flip fallback.
  if (crossfade) {
    // Brings the global crossfade (styles.css) online for this flip so every
    // surface settles together, then releases it once the 150ms has passed.
    root.classList.add('theme-switching');
  }

  root.classList.remove('light', 'dark');

  root.classList.add(theme);
  root.style.colorScheme = theme;

  if (crossfade) {
    window.clearTimeout(clearTimer);
    clearTimer = window.setTimeout(() => root.classList.remove('theme-switching'), 200);
  }
}

let clearTimer = 0;

const RIPPLE_MS = 500;

function playRipple(
  origin: ThemeOrigin,
  transition: ReturnType<typeof document.startViewTransition>,
) {
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );

  void transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${origin.x}px ${origin.y}px)`,
          `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
        ],
      },
      {
        duration: RIPPLE_MS,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)',
        fill: 'both',
      },
    );
  });
}

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.matches('input, textarea, select, button, [contenteditable="true"]') ||
      target.closest('[data-terminal-input]') !== null)
  );
}

export function ThemeProvider({
  children,
  defaultTheme = 'dark',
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
    const stored = window.localStorage.getItem(storageKey);
    if (stored === 'auto' || stored === 'system') {
      window.localStorage.setItem(storageKey, 'dark');
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    applyTheme(theme);
  }, [theme, hydrated]);

  const setTheme = useCallback(
    // With origin: wrap the class flip in startViewTransition AND animate an
    // expanding clip-path circle from the click point (the "ripple").
    // Without (or when VT/reduced-motion unavailable): plain flip + crossfade.
    (next: Theme, origin?: ThemeOrigin) => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (origin && !reduce && typeof document.startViewTransition === 'function') {
        const flip = () => {
          window.localStorage.setItem(storageKey, next);
          window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
          applyTheme(next, false);
        };

        const transition = document.startViewTransition(flip);
        playRipple(origin, transition);
      } else {
        window.localStorage.setItem(storageKey, next);
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
        applyTheme(next);
      }
    },
    [storageKey],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !event.shiftKey ||
        event.key.toLowerCase() !== 'd' ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat ||
        isTypingTarget(event.target)
      ) {
        return;
      }

      event.preventDefault();
      setTheme(theme === 'dark' ? 'light' : 'dark', {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setTheme, theme]);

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
