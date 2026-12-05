import { cn } from '@/lib/utils';

interface McmTagProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent';
  className?: string;
}

export function McmTag({ children, variant = 'default', className }: McmTagProps) {
  return (
    <span
      className={cn(
        'rounded-full border px-2.5 py-1 type-control transition-colors duration-200',
        variant === 'accent'
          ? 'border-primary/30 bg-primary/5 text-primary-text'
          : 'border-border bg-transparent text-muted-foreground',
        className
      )}
    >
      {children}
    </span>
  );
}
