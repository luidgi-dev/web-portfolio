import type { Stat } from '@/lib/projects';
import { cn } from '@/lib/utils';

// Key figures at reading size, one per line. The label comes first for screen readers;
// `order` puts the value first on screen.
export function FigureList({ items, className }: { items: Stat[]; className?: string }) {
  return (
    <dl className={cn('divide-y divide-border border-y border-border', className)}>
      {items.map((item) => (
        <div key={item.label} className="grid grid-cols-[4.5rem_1fr] gap-x-4 py-3 text-sm">
          <dt className="order-2">{item.label}</dt>
          <dd className="order-1 font-semibold tabular-nums">{item.value}</dd>
          <dd className="order-3 col-start-2 text-xs leading-relaxed text-muted-foreground">
            {item.note}
          </dd>
        </div>
      ))}
    </dl>
  );
}
