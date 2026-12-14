import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { BentoCard } from '@/components/bento/bento-card';
import { CaseStudyCta, CaseStudyModal } from '@/components/bento/case-study-modal';
import { PortfolioCaseStudy } from '@/components/case-study/portfolio-case-study';
import { ambiancePhotos } from '@/components/case-study/portfolio-visuals';
import { ThemePalette } from '@/components/case-study/theme-palette';
import { getProject } from '@/lib/projects';
import { themes } from '@/lib/themes';

export async function PortfolioCard() {
  const [t, tCaseStudy, locale] = await Promise.all([
    getTranslations('HomePage'),
    getTranslations('CaseStudy'),
    getLocale(),
  ]);
  const { meta, content, number } = getProject('portfolio', locale);

  return (
    <BentoCard
      colSpan={1}
      rowSpan={2}
      interactive
      label={content.type}
      labelStyle="chip"
      className="relative overflow-hidden"
    >
      <div className="relative flex h-full flex-col" data-testid="portfolio-card">
        <div
          role="img"
          aria-label={t('portfolioRoomsLabel')}
          className="grid grid-cols-4 gap-1.5 md:grid-cols-2 lg:grid-cols-4"
        >
          {themes.map(({ id }) => (
            <div key={id} className="overflow-hidden rounded-[3px] border border-border">
              <div className="relative h-20">
                <Image
                  src={ambiancePhotos[id].src}
                  alt=""
                  fill
                  // The landscape photo is cropped to 80px tall, so it is drawn wider than its frame.
                  sizes="110px"
                  className="object-cover"
                />
              </div>
              <ThemePalette
                themeId={id}
                swatchClassName="h-4 border-r border-border last:border-r-0"
              />
            </div>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t('projectTagsLabel')}>
          {content.tags.map((tag) => (
            <li key={tag}>
              <span className="bento-chip">{tag}</span>
            </li>
          ))}
        </ul>
        <h2 className="mt-4 font-display text-xl font-bold tracking-tight">{content.title}</h2>
        <p className="mt-2 font-sans text-sm font-semibold tracking-tight text-foreground/90">
          {content.tagline}
        </p>
        <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-foreground/90">
          {content.summary}
        </p>
        <CaseStudyCta />
      </div>
      <CaseStudyModal
        study="portfolio"
        openLabel={t('portfolioOpenLabel')}
        title={content.title}
        kicker={tCaseStudy('kicker', { number, type: content.type })}
        description={content.tagline}
      >
        <PortfolioCaseStudy meta={meta} content={content} />
      </CaseStudyModal>
    </BentoCard>
  );
}
