import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { type Service, SERVICES } from '@constants';
import { cn } from '@utils';
import { Leaf, Reveal, ServiceCard } from '@views/site';

/** The other two, in the design's order. */
const OTHERS = { web: ['app', 'graphic'], app: ['web', 'graphic'], graphic: ['app', 'web'] } as const satisfies Record<
  Service,
  readonly Service[]
>;
/** Where each page's circles sit in its first panel. */
const PLACE = {
  web: 'desktop:start-58.5 desktop:top-0',
  app: 'desktop:start-0 desktop:-top-0',
  graphic: 'desktop:start-0 desktop:-top-0',
} as const;

/** One kind of work: what it is, what was made, and the way to the other two. */
const ServicePage: FC<{ service: Service }> = ({ service }) => {
  const { t } = useAppTranslation('site');

  return (
    <>
      <Leaf className="start-0 top-70.25 rtl:-scale-x-100" />
      <section
        key={service}
        className="wide-column tablet:rounded-panel tablet:h-63 bg-peach bloom-in relative flex h-80 items-center justify-center overflow-hidden text-center text-white"
      >
        <picture className="contents">
          <source media="(width >= 48rem)" srcSet={`/patterns/${service}.svg`} />
          <img src="/patterns/intro-mobile.svg" alt="" className={cn('tablet:-start-5 absolute end-0 top-0 max-w-none', PLACE[service])} />
        </picture>
        <div className="relative px-6">
          <h1 className="type-hero rise-in">{t(`service.${service}.name`)}</h1>
          <p className="type-body rise-in mx-auto mt-6 max-w-100 [--step:1]">{t(`service.${service}.text`)}</p>
        </div>
      </section>

      <ul className="column desktop:grid-cols-3 desktop:gap-x-7.5 desktop:gap-y-8 desktop:pt-40 tablet:gap-8 tablet:pt-30 grid gap-10 pt-24">
        {SERVICES[service].map((id, index) => (
          <li key={id}>
            <Reveal step={index % 3} className="h-full">
              <article className="group rounded-panel bg-blush hover:bg-peach tablet:max-desktop:flex tablet:max-desktop:h-77.5 h-full overflow-hidden text-center transition-colors">
                <div className="tablet:max-desktop:h-full tablet:max-desktop:w-1/2 h-80 shrink-0 overflow-hidden">
                  <img
                    src={`/projects/${id}.jpg`}
                    alt=""
                    width="700"
                    height="640"
                    loading="lazy"
                    className="size-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="tablet:max-desktop:flex tablet:max-desktop:grow tablet:max-desktop:flex-col tablet:max-desktop:justify-center px-7.5 py-8">
                  <h2 className="type-name text-peach transition-colors group-hover:text-white">{t(`project.${id}.name`)}</h2>
                  <p className="type-body text-ink mt-4 transition-colors group-hover:text-white">{t(`project.${id}.text`)}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <section
        aria-label={t('service.more')}
        className="column desktop:grid-cols-2 desktop:gap-7.5 desktop:pt-40 tablet:pt-30 grid gap-6 pt-24"
      >
        {OTHERS[service].map((other, index) => (
          <ServiceCard key={other} service={other} step={index} />
        ))}
      </section>
    </>
  );
};

export default ServicePage;
