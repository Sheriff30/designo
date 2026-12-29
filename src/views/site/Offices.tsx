import type { FC } from 'react';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { OFFICES } from '@constants';
import { FULL_ROUTES_PATH } from '@routes';

import { ArtCircle } from './ArtCircle';
import { Reveal } from './Reveal';
import { siteButton } from './siteButton';

/** The three countries, each leading to its place on the locations page. */
export const Offices: FC = () => {
  const { t } = useAppTranslation('site');

  return (
    <section aria-label={t('office.list')} className="column">
      <ul className="desktop:grid-cols-3 desktop:gap-7.5 tablet:gap-20 grid gap-12">
        {OFFICES.map(({ id }, index) => (
          <li key={id}>
            <Reveal step={index} className="flex flex-col items-center text-center">
              <ArtCircle name={id} turn={index} />
              <h2 className="type-name text-ink mt-12">{t(`office.${id}.name`)}</h2>
              <KitLink href={`${FULL_ROUTES_PATH.SITE.LOCATIONS}#${id}`} className={siteButton({ look: 'peach', className: 'mt-8' })}>
                {t('office.see')}
                <span className="sr-only"> {t(`office.${id}.name`)}</span>
              </KitLink>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
};
