import { cn } from '@/lib/utils';

export function SectionLabel({ className, ...props }: React.ComponentProps<'h3'>) {
  return <h3 className={cn('type-meta text-muted-foreground', className)} {...props} />;
}
