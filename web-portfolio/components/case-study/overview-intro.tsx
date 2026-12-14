import type { ReactNode } from 'react';
import { bodyText } from '@/components/case-study/case-study-shell';
import { SpecList, SpecRow } from '@/components/case-study/spec-list';
import { cn } from '@/lib/utils';

// The parts of an overview opening. Each case study lays them out its own way.
interface OverviewTextProps {
  overview: { heading: string; paragraphs: string[] };
  className?: string;
}

export function OverviewText({ overview, className }: OverviewTextProps) {
  return (
    <div className={className}>
      <h3 className="font-display text-2xl leading-snug font-bold tracking-tight md:text-3xl">
        {overview.heading}
      </h3>
      {overview.paragraphs.map((paragraph) => (
        <p key={paragraph} className={cn('mt-4', bodyText)}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export interface Fact {
  label: string;
  value: string;
}

interface OverviewFactsProps {
  facts: Fact[];
  // Shown under the facts, e.g. a link to the live project.
  children?: ReactNode;
}

export function OverviewFacts({ facts, children }: OverviewFactsProps) {
  return (
    <div>
      <SpecList>
        {facts.map((fact) => (
          <SpecRow key={fact.label} label={fact.label}>
            {fact.value}
          </SpecRow>
        ))}
      </SpecList>
      {children}
    </div>
  );
}

// The facts side by side, as a caption strip above the text.
export function OverviewFactStrip({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 border-b border-border pb-6 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="type-meta text-muted-foreground">{fact.label}</dt>
          <dd className="mt-1.5 text-sm leading-relaxed">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
