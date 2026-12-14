import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { CaseStudyShell } from '@/components/case-study/case-study-shell';
import { BuildLogChapter } from '@/components/case-study/chapters/build-log-chapter';
import { EngineeringChapter } from '@/components/case-study/chapters/engineering-chapter';
import { OverviewChapter } from '@/components/case-study/chapters/overview-chapter';
import { DesignChapter } from '@/components/case-study/design-chapter';
import { Plate } from '@/components/case-study/figure-plate';
import { PhotoFrame, usePhotoCredit } from '@/components/case-study/photo-frame';
import { ambiancePhotos, evidenceShots } from '@/components/case-study/portfolio-visuals';
import type { PortfolioContent, ProjectMeta } from '@/lib/projects';
import { DEFAULT_THEME_ID, themeName, themes } from '@/lib/themes';

interface PortfolioCaseStudyProps {
  meta: ProjectMeta;
  content: PortfolioContent;
}

export function PortfolioCaseStudy({ meta, content }: PortfolioCaseStudyProps) {
  const t = useTranslations('CaseStudy');
  const { overview, design, engineering, buildLog } = content;
  const locale = useLocale();
  const credit = usePhotoCredit();
  // The room behind the default ambiance, the first one a visitor sees.
  const room = themes.find((theme) => theme.id === DEFAULT_THEME_ID)!;
  // The caption above each shot already describes it.
  const evidence = (key: keyof typeof evidenceShots) => (
    <Image
      src={evidenceShots[key].src}
      alt=""
      width={evidenceShots[key].width}
      height={evidenceShots[key].height}
      sizes="(min-width: 1024px) 35vw, 90vw"
      className="w-full rounded-[2px] border border-border"
    />
  );

  return (
    <CaseStudyShell
      chapters={[
        {
          value: 'overview',
          label: 'tabOverview',
          render: () => (
            <OverviewChapter
              overview={overview}
              link={{ href: meta.url, label: t('codeCta') }}
              picture={
                <Plate
                  label={`${room.number} · ${themeName(room, locale)}`}
                  caption={credit(ambiancePhotos[room.id])}
                >
                  <PhotoFrame
                    photo={ambiancePhotos[room.id]}
                    alt={design.ambiances.items[room.id].alt}
                    className="aspect-[4/3] md:aspect-[4/5]"
                    sizes="(min-width: 768px) 30vw, 90vw"
                  />
                </Plate>
              }
            />
          ),
        },
        {
          value: 'design',
          label: 'tabDesign',
          render: () => <DesignChapter design={design} />,
        },
        {
          value: 'engineering',
          label: 'tabEngineering',
          render: () => <EngineeringChapter engineering={engineering} />,
        },
        {
          value: 'buildLog',
          label: 'tabBuildLog',
          render: () => (
            <BuildLogChapter
              buildLog={buildLog}
              figuresOn="paint-card"
              evidence={{ before: evidence('before'), after: evidence('after') }}
            />
          ),
        },
      ]}
    />
  );
}
