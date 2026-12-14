import { swatchClass } from '@/components/case-study/swatch';
import type { Stat } from '@/lib/projects';
import { cn } from '@/lib/utils';

export type FigureBoardMaterial = 'teak' | 'paint-card';

interface FigureBoardProps {
  items: Stat[];
  // Each study has its own object, so two build logs never look alike.
  material: FigureBoardMaterial;
  className?: string;
}

// Key figures carried by a single object: a teak board, or a paint card with one color per
// figure. The label comes first for screen readers; `order` puts the value first on screen.
export function FigureBoard({ items, material, className }: FigureBoardProps) {
  return (
    <dl className={cn('figure-board', `figure-board-${material}`, className)}>
      {items.map((item, index) => (
        <div
          key={item.label}
          className={cn(
            'grid grid-cols-[5.5rem_1fr] gap-x-4 px-6 py-5',
            material === 'paint-card' && ['material', swatchClass(index)]
          )}
        >
          <dt className="order-2 text-sm font-medium">{item.label}</dt>
          <dd className="order-1 row-span-2 self-center font-display text-4xl leading-none font-bold tracking-tight lining-nums">
            {item.value}
          </dd>
          <dd className="order-3 col-start-2 mt-1 text-xs leading-relaxed">{item.note}</dd>
        </div>
      ))}
    </dl>
  );
}
