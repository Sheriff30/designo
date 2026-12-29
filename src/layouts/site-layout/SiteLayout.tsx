import { Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';

import { Spinner } from '@components/ui';

import { Toaster } from '@components/shared';

import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

const { SITE } = FULL_ROUTES_PATH;

/** The site's frame: the header, the page and the footer. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const { t } = useAppTranslation('site');
  const hasCall = pathname !== SITE.CONTACT && pathname !== SITE.INBOX;

  return (
    <>
      <Toaster />
      <a
        href="#main"
        className="bg-night focus-ring type-link sr-only z-50 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('nav.skip')}
      </a>
      <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="grow outline-none">
          <Suspense
            fallback={
              <div className="flex h-dvh items-center justify-center">
                <Spinner size="lg" />
              </div>
            }
          >
            <div key={pathname} className="page-in">
              <Outlet />
            </div>
          </Suspense>
        </main>
        <SiteFooter hasCall={hasCall} />
      </div>
      <ScrollRestoration />
    </>
  );
}
