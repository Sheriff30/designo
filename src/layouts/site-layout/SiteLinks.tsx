import type { FC } from 'react';
import { useLocation } from 'react-router';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

const LINKS = [
  { key: 'company', href: FULL_ROUTES_PATH.SITE.ABOUT },
  { key: 'locations', href: FULL_ROUTES_PATH.SITE.LOCATIONS },
  { key: 'contact', href: FULL_ROUTES_PATH.SITE.CONTACT },
] as const;

type SiteLinksProps = { className: string; linkClassName: string; onPick?: () => void };

/** The site's three pages, for the header, the phone menu and the footer. */
export const SiteLinks: FC<SiteLinksProps> = ({ className, linkClassName, onPick }) => {
  const { t } = useAppTranslation('site');
  const { pathname } = useLocation();

  return (
    <ul className={className}>
      {LINKS.map(({ key, href }) => (
        <li key={key}>
          <KitLink href={href} onClick={onPick} aria-current={pathname === href ? 'page' : undefined} className={linkClassName}>
            {t(`nav.${key}`)}
          </KitLink>
        </li>
      ))}
    </ul>
  );
};
