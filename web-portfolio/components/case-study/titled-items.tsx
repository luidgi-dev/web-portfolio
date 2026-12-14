import { bodyText } from '@/components/case-study/case-study-shell';
import type { TitledItem } from '@/lib/projects';
import { cn } from '@/lib/utils';

interface TitledItemsProps {
  items: TitledItem[];
  className?: string;
}

// Reference entries, read by scanning the titles: title on the left, text on the right.
export function TitledRows({ items, className }: TitledItemsProps) {
  return (
    <ul className={cn('divide-y divide-border border-y border-border', className)}>
      {items.map((item) => (
        <li key={item.title} className="grid gap-x-8 gap-y-1.5 py-4 md:grid-cols-[1fr_2fr]">
          <h4 className="font-display text-lg leading-tight font-bold">{item.title}</h4>
          <p className="text-sm leading-relaxed text-foreground/85">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

interface TitledProseProps extends TitledItemsProps {
  // h3 when the items open a chapter, h4 under a section label.
  as?: 'h3' | 'h4';
}

// Short texts meant to be read through, two abreast.
export function TitledProse({ items, className, as: Heading = 'h3' }: TitledProseProps) {
  return (
    <div className={cn('grid gap-10 md:grid-cols-2 lg:gap-x-14', className)}>
      {items.map((item) => (
        <section key={item.title}>
          <Heading className="font-display text-xl leading-tight font-bold tracking-tight md:text-2xl">
            {item.title}
          </Heading>
          <p className={cn('mt-3', bodyText)}>{item.body}</p>
        </section>
      ))}
    </div>
  );
}
