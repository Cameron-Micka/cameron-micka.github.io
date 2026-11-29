import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { journeyTitle } from '@/content/grandfathersJourney';
import { isDarkTheme, subscribeTheme } from '@/settings';
import { ErrorBoundary } from '@/ui/ErrorBoundary';
import { installScreenshotShortcut } from '@/ui/screenshot';
import { SITE, SOCIAL, UI } from '@/ui/strings';

const PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${SITE.name} \u2014 ${SITE.role}`,
    description:
      "Games, mixed reality, and creative tools. Explore Cameron Micka's work at Microsoft, Fun Bits, and LucasArts through a hand-built 3D career timeline.",
  },
  '/about': {
    title: `About \u2014 ${SITE.name}`,
    description:
      'Meet Cameron Micka, a principal software engineer bridging design and engineering across mixed reality, games, and real-time graphics.',
  },
  '/blog': {
    title: `Blog \u2014 ${SITE.name}`,
    description: 'Stories, field notes, and reflections by Cameron Micka.',
  },
  '/blog/grandfathers-journey': {
    title: `${journeyTitle} \u2014 ${SITE.name}`,
    description:
      'A route map and itinerary reconstructed from a silent family film of a two-year journey around the world, 1928 to 1930.',
  },
  '/photography': {
    title: `Photography \u2014 ${SITE.name}`,
    description:
      'Nature and automotive photography by Cameron Micka. Frames from the road and the trail, shot for the love of light.',
  },
};

// Browser chrome colors; each matches its theme's --bg.
const THEME_COLORS = { light: '#eef0f3', dark: '#15181e' } as const;

export default function RootLayout() {
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const previousPath = useRef(pathname);
  const dark = useSyncExternalStore(subscribeTheme, isDarkTheme, () => false);
  const metadata = PAGES[path] ?? {
    title: `Page not found \u2014 ${SITE.name}`,
    description:
      "This page drifted out of orbit. Return to Cameron Micka's portfolio.",
  };

  useEffect(() => installScreenshotShortcut(), []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <ErrorBoundary>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta
          name="theme-color"
          content={dark ? THEME_COLORS.dark : THEME_COLORS.light}
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content={`${SITE.url}${path}`} />
        <meta property="og:image" content={`${SITE.url}/og.jpg`} />
        <meta property="og:image:width" content="1514" />
        <meta property="og:image:height" content="768" />
        <meta
          property="og:image:alt"
          content="Cameron Micka's interactive career timeline with a series of planets in space."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={`${SITE.url}/og.jpg`} />
        {PAGES[path] ? (
          <link rel="canonical" href={`${SITE.url}${path}`} />
        ) : (
          <meta name="robots" content="noindex" />
        )}
      </Head>
      <a className="skip-link" href="#main-content">
        {UI.skip}
      </a>
      <Outlet />
      {path !== '/' && (
        <footer className="site-footer">
          <div>
            <Link to="/about#contact">Get in touch</Link>
            <a
              href={`${SOCIAL.github}/cameron-micka.github.io`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View source
            </a>
          </div>
        </footer>
      )}
    </ErrorBoundary>
  );
}
