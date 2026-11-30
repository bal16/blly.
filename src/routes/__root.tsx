import { TanStackDevtools } from '@tanstack/react-devtools';
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import Footer from '#/components/Footer';
import Header from '#/components/Header';
import NotFound from '#/components/NotFound';
import ScrollTop from '#/components/ScrollTop';
import { ThemeProvider } from '#/components/theme-provider';
import { TooltipProvider } from '#/components/ui/tooltip';
import { channelsById, contactChannels } from '#/lib/contact';
import { staticContent } from '#/lib/content';
import { fetchGithubActivity } from '#/lib/github';

const { site } = staticContent;

import appCss from '#/styles.css?url';

const SITE_URL = 'https://ahmadhamidbalya.vercel.app';
const TITLE = 'Ahmad Hamid Balya — Software Developer';
const DESCRIPTION =
  'Portfolio of Ahmad Hamid Balya — software developer and Cloud & DevOps engineer. ' +
  'I build software, then figure out how to ship and run it reliably.';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: SITE_URL,
  image: `${SITE_URL}/og.png`,
  description: DESCRIPTION,
  jobTitle: site.role,
  email: channelsById.email?.display,
  sameAs: contactChannels.filter((c) => c.external).map((c) => c.href),
};

export const Route = createRootRoute({
  loader: async () => ({
    githubActivity: await fetchGithubActivity(),
  }),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:site_name', content: 'Ahmad Hamid Balya' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: `${SITE_URL}/og.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
      {
        property: 'og:image:alt',
        content: 'Ahmad Hamid Balya — Software developer, Cloud & DevOps',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'theme-color', content: '#1e1e2e' },
      {
        name: 'google-site-verification',
        content: '_8yYa7KYYQgP4bVxXP4bdprWFaSpFUUcF4VroA-sV-Y',
      },
    ],
    links: [
      { rel: 'canonical', href: SITE_URL },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'stylesheet', href: appCss },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(JSON_LD),
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { githubActivity } = Route.useLoaderData();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-background font-sans wrap-anywhere antialiased">
        <ThemeProvider defaultTheme="dark" storageKey="theme">
          <TooltipProvider>
            <Header />
            {children}
            <Footer githubActivity={githubActivity} />
            <ScrollTop />
          </TooltipProvider>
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
