import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Tabs, TabsList, TabsPanel, TabsTab } from './tabs';

const scrollIntoView = vi.fn();

function renderTabs({ listBottom, panelTop }: { listBottom: number; panelTop: number }) {
  render(
    <Tabs defaultValue="one">
      <TabsList>
        <TabsTab value="one">One</TabsTab>
        <TabsTab value="two">Two</TabsTab>
      </TabsList>
      <TabsPanel value="one">First</TabsPanel>
      <TabsPanel value="two">Second</TabsPanel>
    </Tabs>
  );
  vi.spyOn(screen.getByRole('tablist'), 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 100, listBottom)
  );
  vi.spyOn(screen.getByRole('tabpanel'), 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, panelTop, 100, 500)
  );
}

describe('Tabs', () => {
  // jsdom does not implement scrollIntoView.
  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    scrollIntoView.mockReset();
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
  });

  it('starts the next panel at its top when the current one is under the list', () => {
    renderTabs({ listBottom: 44, panelTop: -300 });
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));

    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it('does not scroll when the panel is already in view', () => {
    renderTabs({ listBottom: 44, panelTop: 68 });
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));

    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
