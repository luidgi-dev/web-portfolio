import type { ProjectSlug } from '@/lib/projects';

export type StudySlug = ProjectSlug | 'professional-work';

export const STUDY_PARAM = 'study';

// The query string with the given case study open, or with none. Other params are kept.
export function studySearch(search: string, study: StudySlug | null) {
  const params = new URLSearchParams(search);
  if (study) params.set(STUDY_PARAM, study);
  else params.delete(STUDY_PARAM);

  return params.size > 0 ? `?${params}` : '';
}
