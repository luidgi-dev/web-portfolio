import { describe, expect, it } from 'vitest';
import { studySearch } from './study-link';

describe('studySearch', () => {
  it('opens a study and keeps the other params', () => {
    expect(studySearch('', 'strive')).toBe('?study=strive');
    expect(studySearch('?utm_source=cv', 'strive')).toBe('?utm_source=cv&study=strive');
  });

  it('replaces the study already open', () => {
    expect(studySearch('?study=strive', 'portfolio')).toBe('?study=portfolio');
  });

  it('closes the study and leaves no bare question mark', () => {
    expect(studySearch('?study=strive', null)).toBe('');
    expect(studySearch('?study=strive&utm_source=cv', null)).toBe('?utm_source=cv');
  });
});
