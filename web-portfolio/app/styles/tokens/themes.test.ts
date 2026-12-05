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

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const textTokens = ['foreground', 'muted-foreground', 'primary-text', 'accent-text'];
const surfaces = ['card', 'background'];

describe('theme text tokens', () => {
  for (const themeId of themeIds) {
    for (const text of textTokens) {
      for (const surface of surfaces) {
        it(`${themeId}: --${text} on --${surface} reaches WCAG AA (4.5:1)`, () => {
          const ratio = contrast(readToken(themeId, text), readToken(themeId, surface));
          expect(ratio).toBeGreaterThanOrEqual(4.5);
        });
      }
    }
  }
});
