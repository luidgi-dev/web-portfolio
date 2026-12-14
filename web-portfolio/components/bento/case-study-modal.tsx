'use client';

import { useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Modal, ModalContent, ModalTrigger } from '@/components/ui/modal';
import { STUDY_PARAM, studySearch, type StudySlug } from '@/lib/study-link';

// The "See how it works" line at the bottom of a card that opens a case study.
export function CaseStudyCta() {
  const t = useTranslations('HomePage');

  return (
    <p
      className="mt-4 inline-flex items-center gap-2 text-foreground/80 transition-colors group-hover:text-primary-text"
      aria-hidden="true"
    >
      <span className="type-control">{t('caseStudyCta')}</span>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </p>
  );
}

interface CaseStudyModalProps {
  study: StudySlug;
  openLabel: string;
  title: string;
  kicker: string;
  description: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children: React.ReactNode;
}

// Marks a history entry opened from the page, so the entry below it is the closed page.
const OPENED_HERE = 'studyOpenedHere';

// Makes the whole card the trigger of the case study modal; the card needs
// `interactive` (BentoCard is already `relative`).
// The URL is the only state: ?study=<slug> opens the modal, so a link, a click and the
// back button all go through the same path.
export function CaseStudyModal({ study, openLabel, children, ...content }: CaseStudyModalProps) {
  const t = useTranslations('HomePage');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const goingBack = useRef(false);
  const open = useSearchParams().get(STUDY_PARAM) === study;

  function handleOpenChange(nextOpen: boolean) {
    const { pathname, search } = window.location;

    if (nextOpen) {
      const url = pathname + studySearch(search, study);
      window.history.pushState({ [OPENED_HERE]: true }, '', url);
    } else if (window.history.state?.[OPENED_HERE]) {
      // Going back is asynchronous: a second close before it lands would leave the site.
      if (goingBack.current) return;
      goingBack.current = true;
      window.addEventListener('popstate', () => (goingBack.current = false), { once: true });
      window.history.back();
    } else {
      // Opened from a shared link: going back would leave the site.
      window.history.replaceState(null, '', pathname + studySearch(search, null));
    }
  }

  return (
    <Modal open={open} onOpenChange={handleOpenChange}>
      <ModalTrigger
        ref={triggerRef}
        aria-label={openLabel}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
      />
      {/* Opened from a link, the dialog has no trigger to give the focus back to. */}
      <ModalContent closeLabel={t('dialogClose')} finalFocus={triggerRef} {...content}>
        {children}
      </ModalContent>
    </Modal>
  );
}
