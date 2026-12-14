import { useTranslations } from 'next-intl';
import { bodyText, CaseStudyShell } from '@/components/case-study/case-study-shell';
import { ChapterHeading } from '@/components/case-study/chapter-heading';
import { Plate } from '@/components/case-study/figure-plate';
import { FlowDiagram } from '@/components/case-study/flow-diagram';
import { OverviewFactStrip, OverviewText } from '@/components/case-study/overview-intro';
import { TitledProse, TitledRows } from '@/components/case-study/titled-items';
import type { ExperienceContent } from '@/lib/experience';
import { cn, toOrdinal } from '@/lib/utils';

const projectRows = ['problem', 'built', 'result'] as const;

export function ProfessionalWorkStudy({ content }: { content: ExperienceContent }) {
  const t = useTranslations('CaseStudy');
  const { overview, projects, method, takeaways } = content;

  return (
    <CaseStudyShell
      chapters={[
        {
          value: 'overview',
          label: 'tabOverview',
          render: () => (
            <>
              <OverviewFactStrip
                facts={[
                  { label: t('factRole'), value: overview.facts.role },
                  { label: t('factTimeline'), value: overview.facts.timeline },
                  { label: t('factTeams'), value: overview.facts.teams },
                  { label: t('stack'), value: overview.facts.stack },
                ]}
              />
              <OverviewText overview={overview} className="mt-10 max-w-3xl" />
            </>
          ),
        },
        {
          value: 'projects',
          label: 'tabProjects',
          render: () => <ProjectsChapter projects={projects} />,
        },
        {
          value: 'method',
          label: 'tabMethod',
          render: () => (
            <>
              <TitledProse items={[method.planning, method.delivery]} />
              <div className="mt-12">
                <ChapterHeading>{method.choices.heading}</ChapterHeading>
                <TitledRows items={method.choices.items} className="mt-6" />
              </div>
            </>
          ),
        },
        {
          value: 'takeaways',
          label: 'tabTakeaways',
          render: () => <TitledProse items={takeaways} />,
        },
      ]}
    />
  );
}

function ProjectsChapter({ projects }: { projects: ExperienceContent['projects'] }) {
  const t = useTranslations('CaseStudy');

  // Figures are numbered across the chapter, skipping projects without a flow.
  const flows = projects.filter((project) => project.flow);

  return (
    <>
      {projects.map((project) => {
        const figure = toOrdinal(flows.indexOf(project));

        return (
          <article
            key={project.title}
            className="mt-12 border-t border-border pt-8 first:mt-0 first:border-t-0 first:pt-0"
          >
            <h3 className="font-display text-2xl leading-tight font-bold tracking-tight md:text-3xl">
              {project.title}
            </h3>
            <dl className="mt-5 grid gap-6 md:grid-cols-3 md:gap-8">
              {projectRows.map((row) => (
                <div key={row}>
                  <dt className="type-meta text-muted-foreground">{t(row)}</dt>
                  <dd className={cn('mt-2', bodyText)}>{project[row]}</dd>
                </div>
              ))}
            </dl>
            {project.flow ? (
              <div className="mt-8">
                <Plate label={`${t('figureLabel')} ${figure}`} caption={project.flow.caption}>
                  <FlowDiagram steps={project.flow.steps} />
                </Plate>
              </div>
            ) : null}
          </article>
        );
      })}
    </>
  );
}
