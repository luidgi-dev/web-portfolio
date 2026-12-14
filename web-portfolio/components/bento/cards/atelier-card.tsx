import { getTranslations } from 'next-intl/server';
import { BentoCard } from '@/components/bento/bento-card';

export async function AtelierCard() {
  const t = await getTranslations('HomePage');

  return (
    <BentoCard colSpan={1} padded={false}>
      <div className="flex h-full flex-col" data-testid="atelier-card">
        <div className="atelier-material min-h-24 flex-1" aria-hidden="true" />
        <div className="border-t border-border p-4 lg:p-5">
          <p className="type-meta text-muted-foreground">{t('availabilityLabel')}</p>
          <h2 className="mt-2 font-display text-xl font-bold tracking-tight lg:text-2xl">
            {t('availabilityHeadline')}
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-foreground/90">
            {t('availabilityBody')}
          </p>
        </div>
      </div>
    </BentoCard>
  );
}
