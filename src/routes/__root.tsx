import { TanStackDevtools } from '@tanstack/react-devtools';
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import Footer from '#/components/Footer';
import Header from '#/components/Header';
import NotFound from '#/components/NotFound';
import { ThemeProvider } from '#/components/theme-provider';

import appCss from '#/styles.css?url';

const TITLE = 'Ahmad Hamid Balya — Software Developer';
const DESCRIPTION =
  'Portfolio of Ahmad Hamid Balya — software developer and Cloud & DevOps engineer. ' +
  'I build software, then figure out how to ship and run it reliably.';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: TITLE,
      },
      {
        name: 'description',
        content: DESCRIPTION,
      },
      {
        property: 'og:title',
        content: TITLE,
      },
      {
        property: 'og:description',
        content: DESCRIPTION,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:image',
        content: '/headshot-on-white.jpg',
      },
      {
        property: 'og:image:alt',
        content: 'Portrait of Ahmad Hamid Balya',
      },
      {
        name: 'twitter:card',
        content: 'summary',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-background font-sans wrap-anywhere antialiased">
        <ThemeProvider defaultTheme="system" storageKey="theme">
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
