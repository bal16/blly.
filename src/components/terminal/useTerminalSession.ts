import { useCallback, useMemo, useState } from 'react';

import { useTheme } from '#/components/theme-provider';
import { type CommandContext, createSession, submit } from '#/lib/terminal';

export type UseTerminalSessionOptions = {
  script?: string[];
};

export function useTerminalSession({ script = [] }: UseTerminalSessionOptions = {}) {
  const { setTheme } = useTheme();

  const context = useMemo<CommandContext>(
    () => ({
      setTheme,
      openUrl: (href) => {
        window.open(href, '_blank', 'noopener,noreferrer');
      },
      userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent,
    }),
    [setTheme],
  );

  const [session, setSession] = useState(() => createSession({ script, ctx: context }));

  const run = useCallback(
    (raw: string) => {
      setSession((current) => submit(current, raw, context));
    },
    [context],
  );

  return {
    entries: session.entries,
    history: session.history,
    run,
  };
}
