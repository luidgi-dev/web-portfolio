import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { themeIds } from '@/lib/themes';

const css = readFileSync(join(__dirname, 'themes.css'), 'utf8');

function readToken(themeId: string, token: string): string {
  const block = css.match(new RegExp(`\\.${themeId} \\{([\\s\\S]*?)\\n\\}`))?.[1];
  const value = block?.match(new RegExp(`--${token}:\\s*(#[0-9a-f]{6});`, 'i'))?.[1];
  if (!value) throw new Error(`--${token} is missing or not a 6-digit hex in .${themeId}`);
  return value;
}

function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// Same result as CSS color-mix(in srgb, top <amount>, base).
function mix(base: string, top: string, amount: number): string {
  const [b, t] = [channels(base), channels(top)];
  return `#${b
    .map((value, i) => Math.round(value * (1 - amount) + t[i] * amount))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')}`;
}

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Surfaces text sits on, mirrored from the components that paint them.
function surfaces(themeId: string): Record<string, string> {
  const card = readToken(themeId, 'card');
  return {
    card,
    background: readToken(themeId, 'background'),
    // ui/tabs.tsx › TabsTab, inactive state
    'inactive tab': mix(card, readToken(themeId, 'foreground'), 0.04),
    // ui/mcm-tag.tsx, accent variant
    'accent tag': mix(card, readToken(themeId, 'primary'), 0.05),
  };
}

const textTokens = ['foreground', 'muted-foreground', 'primary-text', 'accent-text'];

describe('theme text tokens', () => {
  for (const themeId of themeIds) {
    for (const text of textTokens) {
      for (const [surface, color] of Object.entries(surfaces(themeId))) {
        it(`${themeId}: --${text} on ${surface} reaches WCAG AA (4.5:1)`, () => {
          expect(contrast(readToken(themeId, text), color)).toBeGreaterThanOrEqual(4.5);
        });
      }
    }
  }
});

// Mirrors materials.css: `.material` mixes 40% of a swatch into the card.
describe('text on the case study materials', () => {
  for (const themeId of themeIds) {
    for (const swatch of ['chart-1', 'chart-2', 'chart-3', 'chart-5']) {
      it(`${themeId}: --foreground on the ${swatch} material reaches WCAG AA (4.5:1)`, () => {
        const color = mix(readToken(themeId, 'card'), readToken(themeId, swatch), 0.4);
        expect(contrast(readToken(themeId, 'foreground'), color)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
});
