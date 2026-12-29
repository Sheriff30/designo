import type { FC } from 'react';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { ChevronIcon } from '@assets/icons';
import type { Service } from '@constants';
import { cn } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';

import { Reveal } from './Reveal';

const { SITE } = FULL_ROUTES_PATH;
const HREF = { web: SITE.WEB, app: SITE.APP, graphic: SITE.GRAPHIC } as const;

type ServiceCardProps = { service: Service; step: number; isTall?: boolean };

/** One of the three things the agency does, over its picture. */
export const ServiceCard: FC<ServiceCardProps> = ({ service, step, isTall = false }) => {
  const { t } = useAppTranslation('site');

  return (
    <Reveal
      as="picture"
      step={step}
      className={cn('rounded-panel tablet:h-50 h-62.5 overflow-hidden', isTall ? 'desktop:h-full' : 'desktop:h-77')}
    >
      <KitLink
        href={HREF[service]}
        className="group focus-visible:outline-peach-soft rounded-panel relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden text-center text-white focus-visible:outline-4 focus-visible:-outline-offset-4"
      >
        <picture className="contents">
          <Conditional.If condition={isTall}>
            <source media="(width >= 70rem)" srcSet={`/pictures/${service}-large.jpg`} />
          </Conditional.If>
          <img
            src={`/pictures/${service}.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform group-hover:scale-110"
          />
        </picture>
        <span aria-hidden className="group-hover:bg-peach/80 absolute inset-0 bg-black/50 transition-colors" />
        <h2 className="type-service relative">{t(`service.${service}.name`)}</h2>
        <span className="type-view tablet:mt-3 relative flex items-center gap-4">
          {t('service.view')}
          <ChevronIcon className="text-peach transition-all group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </KitLink>
    </Reveal>
  );
};
