import { RiComputerLine, RiMoonLine, RiSunLine } from "@remixicon/react";

import { useTheme, type Theme } from "./theme-provider";
import { Button } from "./ui/button";

const NEXT_THEME: Record<Theme, Theme> = {
  light: "dark",
  dark: "system",
  system: "light",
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
    theme === "system"
      ? `Theme: system (follows the OS). Click to switch to ${nextTheme} mode.`
      : `Theme: ${theme}. Click to switch to ${nextTheme} mode.`;

  return (
    <Button
      type="button"
      onClick={() => setTheme(nextTheme)}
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
