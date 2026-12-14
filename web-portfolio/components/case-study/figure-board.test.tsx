import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FigureBoard } from '@/components/case-study/figure-board';

const items = [
  { value: '610', label: 'commits', note: 'Source: git' },
  { value: '36', label: 'days with commits', note: 'Peak in May' },
];

describe('FigureBoard', () => {
  it('names each figure before its value and note', () => {
    render(<FigureBoard items={items} material="teak" />);

    const row = screen.getByText('commits').parentElement;
    expect([...(row?.children ?? [])].map((cell) => cell.textContent)).toEqual([
      'commits',
      '610',
      'Source: git',
    ]);
  });

  it('gives each figure of the paint card its own color', () => {
    render(<FigureBoard items={items} material="paint-card" />);

    expect(screen.getByText('commits').parentElement).toHaveClass('material', 'swatch-1');
    expect(screen.getByText('days with commits').parentElement).toHaveClass('material', 'swatch-2');
  });

  it('keeps the teak board in one piece', () => {
    render(<FigureBoard items={items} material="teak" />);

    expect(screen.getByText('commits').parentElement).not.toHaveClass('material');
  });
});
