import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { cn } from '@utils';
import { Reveal } from '@views/site';

type StoryProps = { id: 'talent' | 'deal'; picture: string; pattern: 'two' | 'three'; isFlipped?: boolean };

/** Two paragraphs beside a picture. On a narrow window the picture comes first. */
export const Story: FC<StoryProps> = ({ id, picture, pattern, isFlipped = false }) => {
  const { t } = useAppTranslation('site');

  return (
    <section
      aria-labelledby={id}
      className={cn(
        'wide-column tablet:rounded-panel bg-blush desktop:h-160 relative grid overflow-hidden',
        isFlipped ? 'desktop:grid-cols-about' : 'desktop:grid-cols-about-flip',
      )}
    >
      <Reveal as="picture" className={cn('desktop:h-full h-80 overflow-hidden', isFlipped && 'desktop:order-1')}>
        <picture className="contents">
          <source media="(width >= 70rem)" srcSet={`/pictures/${picture}-desktop.jpg`} />
          <source media="(width >= 48rem)" srcSet={`/pictures/${picture}-tablet.jpg`} />
          <img src={`/pictures/${picture}-mobile.jpg`} alt="" loading="lazy" className="size-full object-cover" />
        </picture>
      </Reveal>
      <div className="desktop:px-23.75 desktop:pb-0 tablet:px-14.5 tablet:pb-17 tablet:pt-17 desktop:pt-0 relative flex items-center overflow-hidden px-6 py-20">
        <img src={`/patterns/${pattern}.svg`} alt="" className="absolute start-0 bottom-0 max-w-none opacity-20 rtl:-scale-x-100" />
        <Reveal className="desktop:text-start relative text-center">
          <h2 id={id} className="type-title text-peach">
            {t(`about.${id}.title`)}
          </h2>
          <p className="type-body text-ink mt-6">{t(`about.${id}.one`)}</p>
          <p className="type-body text-ink mt-6.5">{t(`about.${id}.two`)}</p>
        </Reveal>
      </div>
    </section>
  );
};
