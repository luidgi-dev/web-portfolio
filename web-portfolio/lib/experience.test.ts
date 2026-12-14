import { describe, expect, it } from 'vitest';
import { experienceStats, formatStat } from './experience';

describe('formatStat', () => {
  const format = (locale: string) =>
    experienceStats.map((stat) =>
      formatStat(stat, (value) => new Intl.NumberFormat(locale).format(value))
    );

  it('keeps the prefix and the suffix around the number', () => {
    expect(format('en')).toEqual(['1,100+', '~1,500', '~450', '4']);
  });

  it('groups thousands the French way', () => {
    const [orders, messages] = format('fr');
    expect(orders).toMatch(/^1\s100\+$/);
    expect(messages).toMatch(/^~1\s500$/);
  });
});
