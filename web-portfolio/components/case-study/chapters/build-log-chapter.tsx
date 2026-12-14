import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { bodyText } from '@/components/case-study/case-study-shell';
import { CatalogList } from '@/components/case-study/catalog-list';
import { ChapterHeading } from '@/components/case-study/chapter-heading';
import { PullQuote } from '@/components/case-study/pull-quote';
import { FigureBoard, type FigureBoardMaterial } from '@/components/case-study/figure-board';
import { SectionLabel } from '@/components/case-study/section-label';
import { TitledProse } from '@/components/case-study/titled-items';
import type { ProjectContent } from '@/lib/projects';
import { cn } from '@/lib/utils';

interface BuildLogChapterProps {
  buildLog: ProjectContent['buildLog'];
  figuresOn: FigureBoardMaterial;
  // The visual under each before and after caption, drawn by the project.
  evidence: Record<'before' | 'after', ReactNode>;
}

export function BuildLogChapter({ buildLog, figuresOn, evidence }: BuildLogChapterProps) {
  const t = useTranslations('CaseStudy');

  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <div>
          <SectionLabel>{t('inNumbers')}</SectionLabel>
          <FigureBoard items={buildLog.stats} material={figuresOn} className="mt-3" />
        </div>
        <div>
          <SectionLabel>{t('whereItStands')}</SectionLabel>
          <CatalogList items={buildLog.results} className="mt-3 lg:grid-cols-1" />
        </div>
      </div>
      <div className="mt-12">
        <SectionLabel>{t('lessons')}</SectionLabel>
        <TitledProse as="h4" items={buildLog.lessons} className="mt-4" />
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <ChapterHeading>{buildLog.story.heading}</ChapterHeading>
          {buildLog.story.paragraphs.map((paragraph) => (
            <p key={paragraph} className={cn('mt-5', bodyText)}>
              {paragraph}
            </p>
          ))}
          <PullQuote className="mt-10">{buildLog.story.quote}</PullQuote>
        </div>
        <div className="grid content-start gap-5 rounded-[4px] border border-border p-5">
          {(['before', 'after'] as const).map((key) => (
            <div key={key} className="grid gap-3">
              <p className="text-sm">
                <span className="mr-2 type-meta text-muted-foreground">{t(key)}</span>
                {buildLog.story[key]}
              </p>
              {evidence[key]}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
