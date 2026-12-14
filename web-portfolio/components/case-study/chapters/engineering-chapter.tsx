import { useTranslations } from 'next-intl';
import { ChapterHeading } from '@/components/case-study/chapter-heading';
import { FigureList } from '@/components/case-study/figure-list';
import { SectionLabel } from '@/components/case-study/section-label';
import { StackCapsules } from '@/components/case-study/stack-capsules';
import { Steps } from '@/components/case-study/steps';
import { TitledRows } from '@/components/case-study/titled-items';
import type { ProjectContent } from '@/lib/projects';

interface EngineeringChapterProps {
  engineering: ProjectContent['engineering'];
}

export function EngineeringChapter({ engineering }: EngineeringChapterProps) {
  const t = useTranslations('CaseStudy');

  return (
    <>
      <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <p className="font-display text-xl leading-snug font-bold tracking-tight md:text-2xl">
          {engineering.intro}
        </p>
        <FigureList items={engineering.numbers} />
      </div>
      <div className="mt-12">
        <SectionLabel>{t('stack')}</SectionLabel>
        <div className="mt-4">
          <StackCapsules groups={engineering.stack} />
        </div>
      </div>
      <div className="mt-12">
        <ChapterHeading>{engineering.pipeline.heading}</ChapterHeading>
        <Steps items={engineering.pipeline.steps} className="mt-8 sm:grid-cols-2 lg:grid-cols-4" />
      </div>
      <div className="mt-12">
        <SectionLabel>{t('keyDecisions')}</SectionLabel>
        <TitledRows items={engineering.decisions} className="mt-3" />
      </div>
    </>
  );
}
