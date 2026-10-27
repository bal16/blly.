import { RiComputerLine, RiMoonLine, RiSunLine } from '@remixicon/react';

import { type Theme, useTheme } from './theme-provider';
import { Button } from './ui/button';

const NEXT_THEME: Record<Theme, Theme> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

const ICONS: Record<Theme, React.ReactNode> = {
  light: <RiSunLine className="h-4 w-4" />,
  dark: <RiMoonLine className="h-4 w-4" />,
  system: <RiComputerLine className="h-4 w-4" />,
};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const nextTheme = NEXT_THEME[theme];

  const label =
    theme === 'system'
      ? `Theme: system (follows the OS). Click to switch to ${nextTheme} mode.`
      : `Theme: ${theme}. Click to switch to ${nextTheme} mode.`;

  return (
    <Button
      type="button"
      onClick={(event) => {
        // Ripple origin: cursor position on click; keyboard activation falls
        // back to the button's center so the effect still has an anchor point.
        const rect = event.currentTarget.getBoundingClientRect();
        const fromPointer = event.clientX !== 0 || event.clientY !== 0;

        setTheme(nextTheme, {
          x: fromPointer ? event.clientX : rect.left + rect.width / 2,
          y: fromPointer ? event.clientY : rect.top + rect.height / 2,
        });
      }}
      aria-label={label}
      title={label}
      variant="ghost"
      size="icon-lg"
      className="rounded-full transition"
    >
      {ICONS[theme]}
    </Button>
  );
}
