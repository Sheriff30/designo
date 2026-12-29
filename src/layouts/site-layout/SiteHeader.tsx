import { type FC, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { KitLink, useSetLanguage } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { CloseIcon, MenuIcon } from '@assets/icons';
import { FULL_ROUTES_PATH } from '@routes';

import { SiteLinks } from './SiteLinks';

const LINK =
  'type-link focus-ring text-ink rounded-xs underline decoration-transparent underline-offset-8 transition-colors hover:decoration-current aria-[current]:decoration-peach';

export const SiteHeader: FC = () => {
  const { t, currentLanguage } = useAppTranslation('site');
  const setLanguage = useSetLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const other = currentLanguage === 'ar' ? 'en' : 'ar';
  const handleLanguage = () => setLanguage(other);
  const handlePick = () => setIsOpen(false);
  const logo = (
    <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} onClick={handlePick} aria-label={t('nav.logo')} className="focus-ring rounded-xs">
      <img src="/art/logo-dark.png" alt="" width="202" height="27" />
    </KitLink>
  );

  return (
    <header className="column tablet:h-38.75 flex h-24 items-center justify-between">
      {logo}
      <nav aria-label={t('nav.main')} className="max-tablet:hidden flex items-center gap-10.5">
        <SiteLinks className="desktop:gap-10.5 flex gap-7" linkClassName={LINK} />
        <button type="button" lang={other} onClick={handleLanguage} className={`${LINK} max-desktop:-ms-3.5 cursor-pointer`}>
          {t('nav.language')}
        </button>
      </nav>

      <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
        <DialogPrimitive.Trigger
          aria-label={t('nav.menu')}
          className="focus-ring tablet:hidden text-night -me-3 cursor-pointer rounded-sm p-3"
        >
          <MenuIcon />
        </DialogPrimitive.Trigger>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="veil bg-overlay tablet:hidden fixed inset-0 top-24 z-40" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="veil tablet:hidden fixed inset-x-0 top-0 z-50 bg-white outline-none"
          >
            <DialogPrimitive.Title className="sr-only">{t('nav.menu')}</DialogPrimitive.Title>
            <div className="column flex h-24 items-center justify-between">
              {logo}
              <DialogPrimitive.Close aria-label={t('nav.close')} className="focus-ring text-night -me-3 cursor-pointer rounded-sm p-3">
                <CloseIcon />
              </DialogPrimitive.Close>
            </div>
            <nav aria-label={t('nav.main')} className="bg-night px-6 py-12 text-white">
              <SiteLinks
                className="flex flex-col gap-8"
                linkClassName="type-menu hover:text-peach focus-ring rounded-xs transition-colors"
                onPick={handlePick}
              />
              <button
                type="button"
                lang={other}
                onClick={handleLanguage}
                className="type-link hover:text-peach focus-ring mt-10 cursor-pointer rounded-xs transition-colors"
              >
                {t('nav.language')}
              </button>
            </nav>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </header>
  );
};
