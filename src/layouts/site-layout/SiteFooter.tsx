import type { FC } from 'react';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FacebookIcon, InstagramIcon, PinterestIcon, TwitterIcon, YoutubeIcon } from '@assets/icons';
import { OFFICES } from '@constants';
import { cn } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { Reveal, siteButton } from '@views/site';

import { SiteLinks } from './SiteLinks';

const SOCIAL = [
  { site: 'Facebook', href: 'https://www.facebook.com', Icon: FacebookIcon },
  { site: 'YouTube', href: 'https://www.youtube.com', Icon: YoutubeIcon },
  { site: 'X', href: 'https://x.com', Icon: TwitterIcon },
  { site: 'Pinterest', href: 'https://www.pinterest.com', Icon: PinterestIcon },
  { site: 'Instagram', href: 'https://www.instagram.com', Icon: InstagramIcon },
] as const;
const [CENTRAL] = OFFICES;
const LINK = 'hover:text-peach-soft focus-ring rounded-xs transition-colors';

/** The last word before the footer, half on the page and half on the dark. */
const Call: FC = () => {
  const { t } = useAppTranslation('site');

  return (
    <div className="dusk">
      <section className="column bg-peach rounded-panel desktop:h-73 desktop:flex-row desktop:justify-between desktop:px-23.75 desktop:text-start tablet:h-87.5 max-tablet:min-h-94.75 relative flex flex-col items-center justify-center gap-8 overflow-hidden px-6 text-center text-white">
        <img src="/patterns/call.svg" alt="" className="desktop:-top-36.5 absolute end-0 -top-29.25 max-w-none rtl:-scale-x-100" />
        <Reveal className="desktop:max-w-114.75 tablet:max-w-143.25 relative">
          <h2 className="type-call desktop:mx-0 tablet:max-w-83.75 desktop:max-w-67 mx-auto max-w-70">{t('call.title')}</h2>
          <p className="type-body tablet:mt-4 mt-1.5">{t('call.text')}</p>
        </Reveal>
        <KitLink href={FULL_ROUTES_PATH.SITE.CONTACT} className={siteButton({ className: 'relative shrink-0' })}>
          {t('call.button')}
        </KitLink>
      </section>
    </div>
  );
};

/** On the contact page the call is already answered. */
export const SiteFooter: FC<{ hasCall: boolean }> = ({ hasCall }) => {
  const { t } = useAppTranslation('site');

  return (
    <footer className={cn(hasCall && 'desktop:pt-40 pt-30')}>
      <Conditional.If condition={hasCall}>
        <Call />
      </Conditional.If>
      <div className="bg-night desktop:pt-18 tablet:pt-20 pt-16 pb-6 text-white">
        <div className="column">
          <div className="tablet:flex-row tablet:justify-between tablet:pb-10 max-tablet:contents flex items-center border-b border-white/10">
            <KitLink
              href={FULL_ROUTES_PATH.HOME.INDEX}
              aria-label={t('nav.logo')}
              className="focus-ring max-tablet:block max-tablet:border-b max-tablet:border-white/10 max-tablet:pb-8 rounded-xs"
            >
              <img src="/art/logo-light.png" alt="" width="202" height="27" className="max-tablet:mx-auto" />
            </KitLink>
            <nav aria-label={t('nav.footer')} className="max-tablet:pt-8">
              <SiteLinks
                className="desktop:gap-10.5 tablet:flex-row flex flex-col items-center gap-8"
                linkClassName="type-link focus-ring rounded-xs underline decoration-transparent underline-offset-8 transition-colors hover:decoration-current"
              />
            </nav>
          </div>
          <div className="type-strong tablet:flex-row tablet:text-start tablet:pt-8 desktop:gap-7.5 flex flex-col gap-10 pt-10 text-center">
            <address className="desktop:w-87.5 tablet:w-55.75 text-white/60 not-italic">
              {t('office.canada.office')}
              <bdi className="block font-normal whitespace-pre-line">{t('office.canada.address')}</bdi>
            </address>
            <div className="text-white/60">
              {t('office.central')}
              <a
                href={`tel:${CENTRAL.phone.replaceAll(/[^+\d]/g, '')}`}
                dir="ltr"
                className={cn(LINK, 'max-tablet:mx-auto block w-fit font-normal')}
              >
                P : {CENTRAL.phone}
              </a>
              <a href={`mailto:${CENTRAL.mail}`} dir="ltr" className={cn(LINK, 'max-tablet:mx-auto block w-fit font-normal')}>
                M : {CENTRAL.mail}
              </a>
            </div>
            <ul className="tablet:ms-auto tablet:self-end flex items-center justify-center gap-4">
              {SOCIAL.map(({ site, href, Icon }) => (
                <li key={site}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={site} className={cn(LINK, 'text-peach block')}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="tablet:justify-between mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            {t('nav.demo')}
            <KitLink href={FULL_ROUTES_PATH.SITE.INBOX} className={cn(LINK, 'underline underline-offset-4')}>
              {t('nav.inbox')}
            </KitLink>
          </p>
          <p lang="en" dir="ltr" className="mt-4 text-center text-sm text-white/60">
            Made with love by Sherif Fouad
          </p>
        </div>
      </div>
    </footer>
  );
};
