import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { Photo } from '@/components/case-study/portfolio-visuals';
import { cn } from '@/lib/utils';

export function usePhotoCredit() {
  const t = useTranslations('CaseStudy');

  return (photo: Photo) => {
    if (!photo.credit) return null;
    return photo.credit === 'public-domain'
      ? t('posterCredit')
      : t('photoCredit', { name: photo.credit.pexels });
  };
}

interface PhotoFrameProps {
  photo: Photo;
  alt: string;
  className: string;
  sizes: string;
}

export function PhotoFrame({ photo, alt, className, sizes }: PhotoFrameProps) {
  return (
    <div className={cn('overflow-hidden rounded-[2px] border border-border', className)}>
      <Image
        src={photo.src}
        alt={alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className={cn('size-full object-cover', photo.position)}
      />
    </div>
  );
}
