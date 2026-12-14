import { fireEvent, render, screen, within } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { ProfessionalWorkStudy } from './professional-work-study';
import { experience } from '@/lib/experience';
import type { Locale } from '@/lib/projects';
import enMessages from '@/messages/en.json';
import frMessages from '@/messages/fr.json';

const messages = { en: enMessages, fr: frMessages };

function renderStudy(locale: Locale = 'en') {
  render(
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <ProfessionalWorkStudy content={experience[locale]} />
    </NextIntlClientProvider>
  );
}

function openChapter(name: string) {
  fireEvent.click(screen.getByRole('tab', { name }));
  return screen.getByRole('tabpanel');
}

describe('ProfessionalWorkStudy', () => {
  it('renders four chapters with Overview selected', () => {
    renderStudy();

    const tabs = within(screen.getByRole('tablist', { name: 'Case study chapters' })).getAllByRole(
      'tab'
    );
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      '01Overview',
      '02Projects',
      '03Method',
      '04Takeaways',
    ]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('opens on the heading and the four facts', () => {
    renderStudy();

    const panel = screen.getByRole('tabpanel');
    const { overview } = experience.en;
    expect(within(panel).getByRole('heading', { name: overview.heading })).toBeInTheDocument();
    for (const [label, value] of [
      ['Role', overview.facts.role],
      ['Timeline', overview.facts.timeline],
      ['Teams', overview.facts.teams],
      ['Stack', overview.facts.stack],
    ]) {
      expect(within(panel).getByText(label)).toBeInTheDocument();
      expect(within(panel).getByText(value)).toBeInTheDocument();
    }
  });

  it('shows every project and the two flows, with no row of key figures', () => {
    renderStudy();

    const panel = openChapter('Projects');
    // The figures are on the card and in each result: never as tiles here.
    expect(within(panel).queryByText('1,100+')).not.toBeInTheDocument();
    for (const project of experience.en.projects) {
      expect(within(panel).getByRole('heading', { name: project.title })).toBeInTheDocument();
      expect(within(panel).getByText(project.result)).toBeInTheDocument();
    }

    const flows = within(panel).getAllByRole('figure');
    expect(flows).toHaveLength(2);
    expect(within(flows[1]).getByText('Fig. 02')).toBeInTheDocument();
    expect(
      within(flows[1])
        .getAllByRole('listitem')
        .map((step) => step.textContent)
    ).toEqual(['Order step', 'Python job on Cloud Run', 'Email or text message', 'Payment link']);
  });

  it('explains the method and the tool choices', () => {
    renderStudy();

    const panel = openChapter('Method');
    const { method } = experience.en;
    expect(within(panel).getByText(method.delivery.body)).toBeInTheDocument();
    for (const choice of method.choices.items) {
      expect(within(panel).getByRole('heading', { name: choice.title })).toBeInTheDocument();
    }
  });

  it('lists the four takeaways without numbering them', () => {
    renderStudy();

    const panel = openChapter('Takeaways');
    const headings = within(panel).getAllByRole('heading', { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual(
      experience.en.takeaways.map((item) => item.title)
    );
    expect(within(panel).queryByText('1')).not.toBeInTheDocument();
  });

  it('renders in French', () => {
    renderStudy('fr');

    expect(screen.getByRole('tab', { name: 'Bilan' })).toBeInTheDocument();
    const panel = openChapter('Projets');
    expect(
      within(panel).getByRole('heading', { name: experience.fr.projects[0].title })
    ).toBeInTheDocument();
  });
});
