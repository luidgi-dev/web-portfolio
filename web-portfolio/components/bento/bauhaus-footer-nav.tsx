import { useTranslations } from 'next-intl';
import { siteLinks } from '@/lib/site';
import { cn } from '@/lib/utils';

const linkClass =
  'inline-flex min-h-[44px] items-center font-sans text-xs text-foreground/80 transition-colors duration-200 hover:text-primary-text focus-visible:text-primary-text focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';
const textClass = 'font-sans text-xs text-muted-foreground';

function Separator() {
  return (
    <span className="text-foreground/35" aria-hidden="true">
      ·
    </span>
  );
}

export function BauhausFooterNav() {
  const t = useTranslations('HomePage');

  return (
    <nav className="flex flex-wrap items-center gap-x-2" aria-label={t('bauhausNavLabel')}>
      <a href={siteLinks.privacy} className={linkClass}>
        {t('bauhausPrivacy')}
      </a>
      <Separator />
      <a href={siteLinks.terms} className={linkClass}>
        {t('bauhausTerms')}
      </a>
      <Separator />
      <span className={cn(textClass, 'mr-2')}>© 2026</span>
      {/* No dot before the credit: it wraps to its own line in FR and would leave one hanging. */}
      <span className="inline-flex items-center gap-x-1.5">
        <span className={textClass}>{t('bauhausBuiltBy')}</span>
        <a
          href={siteLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('bauhausCreditLabel')}
          className={linkClass}
        >
          Luidgi
        </a>
      </span>
    </nav>
  );
}
