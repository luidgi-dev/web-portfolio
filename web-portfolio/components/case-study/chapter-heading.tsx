export function ChapterHeading({ children }: { children: string }) {
  return (
    <h3 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
      {children}
    </h3>
  );
}
