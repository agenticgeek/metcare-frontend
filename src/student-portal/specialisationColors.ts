import type { CSSProperties } from 'react';
import type { Specialisation } from '@/lib/api';

/** Same values as the admin portal (`src/lib/specialisations.ts`), taken from each protocol's covers. */
const COLORS: Record<Specialisation, string> = {
  'full-body': '#8A6A4C',
  'full-face': '#8E3B4A',
  'scar-recovery': '#5F5858',
  'lymphatic-preop': '#4F6D88',
};

/** Sets `--type` for student.css; `accent` also recolours the academy buttons and links inside. */
export function specialisationStyle(type: string | undefined, accent = false): CSSProperties | undefined {
  const color = COLORS[type as Specialisation];
  if (!color) return undefined;
  const vars: Record<string, string> = { '--type': color };
  if (accent) vars['--silver'] = color;
  return vars as CSSProperties;
}
