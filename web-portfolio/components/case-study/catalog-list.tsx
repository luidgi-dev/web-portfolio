import { cn } from '@/lib/utils';

// Short sentences between hairlines, in no particular order.
export function CatalogList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('grid gap-x-8 sm:grid-cols-2', className)}>
      {items.map((item) => (
        <li key={item} className="border-t border-(--border-strong) py-3 text-sm leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}
