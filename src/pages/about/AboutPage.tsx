import { useAppTranslation } from '@hooks/shared';

import { Story } from '@views/about';
import { Leaf, Offices } from '@views/site';

function AboutPage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <Leaf className="start-0 top-118.75 rtl:-scale-x-100" />
      <section className="wide-column tablet:rounded-panel bg-peach bloom-in desktop:h-120 desktop:grid-cols-about relative grid overflow-hidden text-white">
        <picture className="contents">
          <source media="(width >= 70rem)" srcSet="/pictures/about-hero-desktop.jpg" />
          <source media="(width >= 48rem)" srcSet="/pictures/about-hero-tablet.jpg" />
          <img
            src="/pictures/about-hero-mobile.jpg"
            alt=""
            fetchPriority="high"
            className="desktop:order-1 desktop:h-full h-80 w-full object-cover"
          />
        </picture>
        <div className="desktop:items-start desktop:px-23.75 desktop:py-0 desktop:text-start tablet:px-14.5 tablet:py-16 relative flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
          <img src="/patterns/about.svg" alt="" className="desktop:-top-40 desktop:-start-1.25 rolling absolute start-0 top-0 max-w-none" />
          <h1 className="type-hero rise-in relative">{t('about.title')}</h1>
          <p className="type-body rise-in tablet:mt-8 desktop:max-w-114.5 relative mt-6 [--step:1]">{t('about.text')}</p>
        </div>
      </section>

      <div className="desktop:pt-40 tablet:pt-30">
        <Story id="talent" picture="world-class-talent" pattern="three" />
      </div>
      <div className="desktop:py-40 relative py-30">
        <Leaf className="start-207.5 top-85.5 max-w-none rtl:-scale-x-100" />
        <Offices />
      </div>
      <Story isFlipped id="deal" picture="real-deal" pattern="two" />
    </>
  );
}

export default AboutPage;
