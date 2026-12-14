import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { BentoLink } from '@/components/bento/bento-link';
import { ChapterHeading } from '@/components/case-study/chapter-heading';
import { OverviewFacts, OverviewText } from '@/components/case-study/overview-intro';
import { TitledRows } from '@/components/case-study/titled-items';
import type { ProjectContent } from '@/lib/projects';

const facts = [
  { key: 'role', label: 'factRole' },
  { key: 'timeline', label: 'factTimeline' },
  { key: 'platform', label: 'factPlatform' },
  { key: 'status', label: 'factStatus' },
] as const;

interface OverviewChapterProps {
  overview: ProjectContent['overview'];
  // Where the project lives; its host doubles as the Availability fact.
  link: { href: string; label: string };
  // A picture the chapter opens on, beside the text and the facts.
  picture?: ReactNode;
}

export function OverviewChapter({ overview, link, picture }: OverviewChapterProps) {
  const t = useTranslations('CaseStudy');
  const text = <OverviewText overview={overview} />;
  const factSheet = (
    <OverviewFacts
      facts={[
        ...facts.map((fact) => ({ label: t(fact.label), value: overview.facts[fact.key] })),
        { label: t('factAvailability'), value: new URL(link.href).host },
      ]}
    >
      <BentoLink
        href={link.href}
        external
        className="project-plaque mt-6 px-[18px] py-3 text-(--project-text) transition-[filter] hover:text-(--project-text)"
      >
        {link.label}
      </BentoLink>
    </OverviewFacts>
  );

  return (
    <>
      {picture ? (
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr] lg:gap-14">
          {picture}
          <div className="grid gap-8">
            {text}
            {factSheet}
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          {text}
          {factSheet}
        </div>
      )}
      <div className="mt-12">
        <ChapterHeading>{overview.pillars.heading}</ChapterHeading>
        <TitledRows items={overview.pillars.items} className="mt-6" />
      </div>
    </>
  );
}
