import type { GroupId } from '@shared/data/cases';
import type { Ink } from '../components/Sheet.astro';

/* The ink of a case's first sheet follows the kind of organisation it was made for. */
export const groupInk: Record<GroupId, Ink> = {
  policy: 'teal',
  eu: 'aqua',
  brand: 'orange',
  local: 'white',
};
