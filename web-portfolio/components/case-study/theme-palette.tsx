import type { ThemeId } from '@/lib/themes';
import { cn } from '@/lib/utils';

// Read from inside the ambiance's own theme class, so all four palettes can show at once.
const swatchTokens = ['bg-background', 'bg-card', 'bg-secondary', 'bg-primary', 'bg-accent'];

interface ThemePaletteProps {
  themeId: ThemeId;
  className?: string;
  swatchClassName?: string;
}

export function ThemePalette({ themeId, className, swatchClassName }: ThemePaletteProps) {
  return (
    <div className={cn(themeId, 'grid grid-cols-5', className)} aria-hidden="true">
      {swatchTokens.map((token) => (
        <span key={token} className={cn(token, swatchClassName)} />
      ))}
    </div>
  );
}
