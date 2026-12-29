import { useAppTranslation } from '@hooks/shared';

import { OFFICES } from '@constants';
import { cn } from '@utils';
import { Reveal } from '@views/site';

const LINK = 'hover:text-peach focus-ring rounded-xs transition-colors';

/** The three offices, with where they are and how to reach them. */
function LocationsPage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <h1 className="sr-only">{t('nav.locations')}</h1>
      <div className="wide-column desktop:gap-8 tablet:gap-30 grid gap-10">
        {OFFICES.map(({ id, phone, mail }, index) => {
          const name = t(`office.${id}.name`);
          const address = t(`office.${id}.address`);
          const isFlipped = index % 2 === 1;
          return (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-name`}
              className={cn(
                'grid scroll-mt-8 desktop:gap-7.5 tablet:gap-7.75',
                isFlipped ? 'desktop:grid-cols-office-flip' : 'desktop:grid-cols-office',
              )}
            >
              <Reveal
                as="picture"
                step={1}
                className={cn('tablet:rounded-panel tablet:h-81.5 h-80 overflow-hidden', !isFlipped && 'desktop:order-1')}
              >
                <a
                  href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(address.replaceAll('\n', ', '))}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('office.map', { name })}
                  className="focus-visible:outline-peach block size-full focus-visible:outline-4 focus-visible:-outline-offset-4"
                >
                  <picture className="contents">
                    <source media="(width >= 70rem)" srcSet={`/maps/${id}.webp`} />
                    <source media="(width >= 48rem)" srcSet={`/maps/${id}-wide.webp`} />
                    <img src={`/maps/${id}.webp`} alt="" className="size-full object-cover transition-transform hover:scale-105" />
                  </picture>
                </a>
              </Reveal>
              <Reveal className="tablet:rounded-panel bg-blush tablet:h-81.5 tablet:text-start relative flex items-center overflow-hidden text-center">
                <img src="/patterns/three.svg" alt="" className="absolute start-0 bottom-0 max-w-none opacity-20 rtl:-scale-x-100" />
                <div className="desktop:ps-23.75 tablet:ps-18.75 relative w-full px-6 py-20">
                  <h2 id={`${id}-name`} className="type-title text-peach">
                    {name}
                  </h2>
                  <div className="tablet:flex-row tablet:gap-7.5 type-strong text-ink mt-6 flex flex-col gap-6">
                    <address className="tablet:w-63.75 not-italic">
                      {t(`office.${id}.office`)}
                      <bdi className="block font-normal whitespace-pre-line">{address}</bdi>
                    </address>
                    <div>
                      {t('office.contact')}
                      <a
                        href={`tel:${phone.replaceAll(/[^+\d]/g, '')}`}
                        dir="ltr"
                        className={cn(LINK, 'block w-fit font-normal max-tablet:mx-auto')}
                      >
                        P : {phone}
                      </a>
                      <a href={`mailto:${mail}`} dir="ltr" className={cn(LINK, 'block w-fit font-normal max-tablet:mx-auto')}>
                        M : {mail}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>
    </>
  );
}

export default LocationsPage;
