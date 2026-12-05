'use client';

import { useLocale } from 'next-intl';
import { useTheme } from '@/components/theme-provider';
import { themeName, themes } from '@/lib/themes';
import { cn } from '@/lib/utils';

export function ThemeSelector() {
  const locale = useLocale();
  const { themeId, setThemeId } = useTheme();

  return (
    <div
      className="grid grid-cols-2 gap-2"
      role="radiogroup"
      aria-label={locale === 'fr' ? 'Ambiances' : 'Ambiances'}
      data-testid="theme-selector"
    >
      {themes.map((theme) => {
        const isActive = themeId === theme.id;
        const label = themeName(theme, locale);

        return (
          <button
            key={theme.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${theme.number} ${label}`}
            onClick={() => setThemeId(theme.id)}
            className={cn(
              'group flex min-h-[44px] flex-col items-center gap-1.5 rounded-lg p-0.5 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'
            )}
          >
            <span
              className={cn(
                'h-12 w-full rounded-xl border border-border/60 transition-[scale,opacity] duration-200',
                // The active swatch is punched like a paint sample chip.
                isActive && 'sample-chip scale-[1.03]',
                !isActive && 'opacity-70 group-hover:scale-[1.02] group-hover:opacity-100'
              )}
              style={{ background: theme.swatchGradient }}
              aria-hidden="true"
            />
            <span
              className={cn(
                'w-full text-center text-xs leading-snug',
                isActive ? 'font-medium text-primary-text' : 'text-muted-foreground'
              )}
            >
              {theme.number} · {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
