import { useAppTranslation } from '@hooks/shared';

import { KitLink } from '@contexts';

import { VALUES } from '@constants';
import { FULL_ROUTES_PATH } from '@routes';
import { ArtCircle, Leaf, Reveal, ServiceCard, siteButton } from '@views/site';

function HomePage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <Leaf className="start-0 top-118.75 rtl:-scale-x-100" />
      <section className="wide-column tablet:rounded-panel desktop:h-160 bg-peach bloom-in relative h-210.75 overflow-hidden text-white">
        <img
          src="/patterns/hero-home.svg"
          alt=""
          className="desktop:end-0 desktop:top-0 desktop:translate-x-0 max-desktop:-translate-x-1/2 max-desktop:rtl:translate-x-1/2 absolute start-1/2 bottom-0 max-w-none"
        />
        <img
          src="/pictures/phone.webp"
          alt=""
          width="624"
          height="913"
          fetchPriority="high"
          className="phone-in desktop:-end-17.5 desktop:-top-7.75 desktop:mx-0 tablet:top-71.25 max-desktop:inset-x-1/2 max-desktop:-ms-78 absolute top-75.5 h-228.25 w-156 max-w-none"
        />
        <div className="desktop:ms-23.75 desktop:mt-36.25 desktop:w-135 desktop:items-start desktop:text-start tablet:mt-15 tablet:max-w-143.25 relative mx-auto mt-20 flex max-w-81.75 flex-col items-center text-center">
          <h1 className="type-hero rise-in">{t('home.title')}</h1>
          <p className="type-body rise-in desktop:mt-5.25 tablet:mt-6 mt-3.5 max-w-111.25 [--step:1]">{t('home.text')}</p>
          <KitLink href={FULL_ROUTES_PATH.SITE.ABOUT} className={siteButton({ className: 'rise-in desktop:mt-10 mt-6 [--step:2]' })}>
            {t('home.more')}
          </KitLink>
        </div>
      </section>

      <section
        aria-label={t('home.services')}
        className="column desktop:grid-cols-2 desktop:grid-rows-2 desktop:gap-x-7.5 desktop:pt-40 grid gap-6 pt-30"
      >
        <div className="desktop:row-span-2">
          <ServiceCard isTall service="web" step={0} />
        </div>
        <ServiceCard service="app" step={1} />
        <ServiceCard service="graphic" step={2} />
      </section>

      <section aria-label={t('home.values')} className="column desktop:pt-40 relative pt-30">
        <Leaf className="start-67.25 top-71.5 max-w-none rotate-180 rtl:-scale-y-100 rtl:rotate-0" />
        <ul className="desktop:grid-cols-3 desktop:gap-7.5 tablet:gap-8 grid gap-20">
          {VALUES.map((id, index) => (
            <li key={id}>
              <Reveal
                step={index}
                className="tablet:max-desktop:flex-row tablet:max-desktop:gap-12 tablet:max-desktop:text-start flex flex-col items-center gap-12 text-center"
              >
                <ArtCircle name={id} turn={index} />
                <div>
                  <h2 className="type-name text-ink">{t(`value.${id}.name`)}</h2>
                  <p className="type-body text-ink tablet:max-desktop:mt-4 mt-8">{t(`value.${id}.text`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default HomePage;
