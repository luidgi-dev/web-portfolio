import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs';
import { toOrdinal } from '@/lib/utils';

export interface CaseStudyChapter {
  value: string;
  // Key of the tab name in the CaseStudy messages.
  label: string;
  render: () => ReactNode;
}

export const bodyText = 'text-[15px] leading-relaxed text-foreground/90';

// The tab numerals are the only numbering of a case study, with the figure numbers.
export function CaseStudyShell({ chapters }: { chapters: CaseStudyChapter[] }) {
  const t = useTranslations('CaseStudy');

  return (
    <Tabs defaultValue={chapters[0].value}>
      <TabsList aria-label={t('tabsLabel')} className="sticky top-0 z-20 bg-card">
        {chapters.map(({ value, label }, index) => (
          <TabsTab key={value} value={value}>
            <span className="mr-2.5 type-meta text-accent-text" aria-hidden="true">
              {toOrdinal(index)}
            </span>
            {t(label)}
          </TabsTab>
        ))}
      </TabsList>
      {chapters.map(({ value, render }) => (
        <TabsPanel key={value} value={value}>
          {render()}
        </TabsPanel>
      ))}
    </Tabs>
  );
}
