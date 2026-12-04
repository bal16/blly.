import { useCallback, useMemo, useState } from 'react';

import { useContent } from '#/components/ContentProvider';
import { useTheme } from '#/components/theme-provider';
import {
  type CommandContext,
  createSession,
  createTerminalRegistry,
  submit,
} from '#/lib/terminal';

export type UseTerminalSessionOptions = {
  script?: string[];
};

export function useTerminalSession({ script = [] }: UseTerminalSessionOptions = {}) {
  const { setTheme } = useTheme();
  const content = useContent();

  const registry = useMemo(() => createTerminalRegistry(content), [content]);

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

  const [session, setSession] = useState(() =>
    createSession({
      script,
      ctx: context,
      siteName: content.site.name,
      find: registry.findCommand,
      run: registry.runCommand,
    }),
  );

  const run = useCallback(
    (raw: string) => {
      setSession((current) => submit(current, raw, context, registry.runCommand));
    },
    [context, registry],
  );

  return {
    entries: session.entries,
    history: session.history,
    run,
    suggest: registry.suggest,
  };
}
