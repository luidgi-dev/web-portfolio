import { useSyncExternalStore } from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import enMessages from '@/messages/en.json';
import { CaseStudyModal } from './case-study-modal';

// The Next.js router re-renders on pushState, replaceState and popstate: same here.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

vi.mock('next/navigation', () => ({
  useSearchParams: () =>
    new URLSearchParams(
      useSyncExternalStore(
        (listener) => {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        () => window.location.search
      )
    ),
}));

function renderAt(url: string) {
  window.history.replaceState(null, '', url);
  render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      {(['strive', 'portfolio'] as const).map((study) => (
        <CaseStudyModal
          key={study}
          study={study}
          openLabel={`Open ${study}`}
          title={study}
          kicker="Case study"
          description="Tagline"
        >
          Content
        </CaseStudyModal>
      ))}
    </NextIntlClientProvider>
  );
}

const currentUrl = () => window.location.pathname + window.location.search;

describe('CaseStudyModal', () => {
  beforeEach(() => {
    for (const method of ['pushState', 'replaceState'] as const) {
      const original = window.history[method].bind(window.history);
      vi.spyOn(window.history, method).mockImplementation((...args) => {
        original(...args);
        notify();
      });
    }
    window.addEventListener('popstate', notify);
  });

  afterEach(() => {
    window.removeEventListener('popstate', notify);
    vi.restoreAllMocks();
  });

  it('stays closed without a study, or with an unknown one', () => {
    renderAt('/en?study=unknown');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens only the study named in the URL', () => {
    renderAt('/en?study=portfolio');

    expect(screen.getByRole('dialog')).toHaveAccessibleName('portfolio');
  });

  it('puts the study in the URL, and closing goes back to the page', async () => {
    renderAt('/en');

    fireEvent.click(screen.getByRole('button', { name: 'Open strive' }));
    expect(currentUrl()).toBe('/en?study=strive');
    expect(screen.getByRole('dialog')).toHaveAccessibleName('strive');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(currentUrl()).toBe('/en'));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('goes back only once when closed twice in a row', async () => {
    renderAt('/en');
    fireEvent.click(screen.getByRole('button', { name: 'Open strive' }));
    const back = vi.spyOn(window.history, 'back');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(back).toHaveBeenCalledOnce();
    await waitFor(() => expect(currentUrl()).toBe('/en'));

    // A later visit can still be closed.
    fireEvent.click(screen.getByRole('button', { name: 'Open strive' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(back).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(currentUrl()).toBe('/en'));
  });

  it('closes with the back button', async () => {
    renderAt('/en');
    fireEvent.click(screen.getByRole('button', { name: 'Open strive' }));

    act(() => window.history.back());

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(currentUrl()).toBe('/en');
  });

  it('closes a shared link in place, keeps other params and focuses the card', async () => {
    renderAt('/en?study=strive&utm_source=cv');
    const back = vi.spyOn(window.history, 'back');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(currentUrl()).toBe('/en?utm_source=cv');
    expect(back).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Open strive' })).toHaveFocus());
  });
});
