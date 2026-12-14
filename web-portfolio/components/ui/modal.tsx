'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

function Modal(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root {...props} />;
}

function ModalTrigger({ className, ...props }: DialogPrimitive.Trigger.Props) {
  return (
    <DialogPrimitive.Trigger
      data-slot="modal-trigger"
      className={cn('cursor-pointer', className)}
      {...props}
    />
  );
}

interface ModalFrameProps {
  title: string;
  kicker?: string;
  description?: string;
  closeLabel: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children?: React.ReactNode;
}

type ModalContentProps = DialogPrimitive.Popup.Props & ModalFrameProps;

// True once the target has scrolled out of the top of the root.
function useScrolledPast(
  rootRef: React.RefObject<HTMLElement | null>,
  targetRef: React.RefObject<HTMLElement | null>
) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!rootRef.current || !targetRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => setPast(!entries[entries.length - 1].isIntersecting),
      { root: rootRef.current }
    );
    observer.observe(targetRef.current);
    return () => observer.disconnect();
  }, [rootRef, targetRef]);

  return past;
}

// The header scrolls away with the content; the bar above it keeps the close button and
// swaps the kicker for the title. Nothing changes height, so the scroll never jumps.
function ModalFrame({
  title,
  kicker,
  description,
  closeLabel,
  titleClassName,
  descriptionClassName,
  children,
}: ModalFrameProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleHidden = useScrolledPast(scrollRef, titleRef);
  const swap = 'transition-opacity duration-200 ease-out motion-reduce:transition-none';

  return (
    <>
      <div className="relative z-20 mx-[13px] mt-[13px] flex h-16 shrink-0 items-center justify-between gap-4 px-3 md:px-7">
        <div className="grid min-w-0 flex-1 items-center *:col-start-1 *:row-start-1">
          {kicker ? (
            <p className={cn('type-meta text-muted-foreground', swap, titleHidden && 'opacity-0')}>
              {kicker}
            </p>
          ) : null}
          <p
            data-slot="modal-bar-title"
            className={cn(
              'truncate font-display text-xl font-bold tracking-tight',
              titleClassName,
              swap,
              !titleHidden && 'opacity-0'
            )}
            aria-hidden="true"
          >
            {title}
          </p>
        </div>
        <DialogPrimitive.Close
          aria-label={closeLabel}
          className="modal-knob inline-flex size-11 shrink-0 items-center justify-center text-foreground/80 transition-colors hover:border-primary hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <X className="size-5" aria-hidden="true" />
        </DialogPrimitive.Close>
      </div>
      {/* Scrolls inside the mat, so content never crosses its line. The scroll padding is
          the height of sticky tabs and the gap under them (44px + 24px). */}
      <div
        ref={scrollRef}
        data-slot="modal-scroll"
        className="relative z-10 mx-3 mb-3 min-h-0 flex-1 scroll-pt-17 overflow-y-auto rounded-b-[10px] px-3 pb-5 md:px-7 md:pb-7"
      >
        <header className="pb-6">
          <DialogPrimitive.Title
            ref={titleRef}
            className={cn(
              'font-display text-4xl leading-none font-bold tracking-tight md:text-[44px]',
              titleClassName
            )}
          >
            {title}
          </DialogPrimitive.Title>
          {description ? (
            <DialogPrimitive.Description
              className={cn(
                'mt-2 font-display text-lg text-foreground/80 italic',
                descriptionClassName
              )}
            >
              {description}
            </DialogPrimitive.Description>
          ) : null}
        </header>
        {children}
      </div>
    </>
  );
}

function ModalContent({
  title,
  kicker,
  description,
  closeLabel,
  titleClassName,
  descriptionClassName,
  className,
  children,
  ...props
}: ModalContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        className={cn(
          'fixed inset-0 z-40 bg-background/60 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,var(--glow-color-strong),transparent_70%)] backdrop-blur-md',
          'transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0'
        )}
      />
      <DialogPrimitive.Popup
        data-slot="modal-content"
        className={cn(
          'fixed inset-0 z-40 m-auto flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-(--border-strong) bg-card text-foreground shadow-(--shadow-modal) outline-none md:h-[80dvh] md:w-[80vw]',
          // Inner mat, like a framed print.
          'before:pointer-events-none before:absolute before:inset-3 before:rounded-[10px] before:border before:border-border',
          // Tailwind v4 translate utilities set the `translate` property, not `transform`.
          'transition-[opacity,translate] duration-200 ease-out',
          'data-starting-style:-translate-y-2.5 data-starting-style:opacity-0',
          'data-ending-style:-translate-y-2.5 data-ending-style:opacity-0',
          className
        )}
        {...props}
      >
        <ModalFrame
          title={title}
          kicker={kicker}
          description={description}
          closeLabel={closeLabel}
          titleClassName={titleClassName}
          descriptionClassName={descriptionClassName}
        >
          {children}
        </ModalFrame>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export { Modal, ModalTrigger, ModalContent };
