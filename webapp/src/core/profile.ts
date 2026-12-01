import type { UserProfile } from './types';

export const DEFAULT_PROFILE: UserProfile = {
  age: undefined,
  sex: undefined,
  pregnant: false,
  infantUnder3: false,
  child3to18: false,
  elderCare: false,
};

export const NHOM_LABELS: Record<string, string> = {
  'mang-thai': 'Mang thai / sau sinh',
  'tre-duoi-3': 'Con dưới 3 tuổi',
  'tre-3-18': 'Con 3–18 tuổi',
  'nguoi-cao-tuoi': 'Chăm người lớn tuổi',
  'tu-35': 'Từ 35 tuổi trở lên',
  'tu-60': 'Từ 60 tuổi trở lên',
  'phu-nu': 'Phụ nữ',
};

export function hasAnyProfileInfo(p: UserProfile): boolean {
  return (
    (typeof p.age === 'number' && Number.isFinite(p.age)) ||
    p.sex === 'm' ||
    p.sex === 'f' ||
    p.pregnant ||
    p.infantUnder3 ||
    p.child3to18 ||
    p.elderCare
  );
}

export function isValidAge(age: unknown): age is number {
  return typeof age === 'number' && Number.isInteger(age) && age >= 0 && age <= 120;
}

/**
 * Derive all atomic `nhom=` tags applicable to a UserProfile.
 * Explicitly ensures age >= 60 activates BOTH 'tu-35' and 'tu-60'.
 */
export function deriveNhomTags(p: UserProfile): Set<string> {
  const tags = new Set<string>();
  if (isValidAge(p.age)) {
    if (p.age >= 35) tags.add('tu-35');
    if (p.age >= 60) tags.add('tu-60');
  }
  if (p.sex === 'f') tags.add('phu-nu');
  if (p.pregnant) tags.add('mang-thai');
  if (p.infantUnder3) tags.add('tre-duoi-3');
  if (p.child3to18) tags.add('tre-3-18');
  if (p.elderCare) tags.add('nguoi-cao-tuoi');
  return tags;
}

/**
 * Evaluate parsed `who` (OR of AND branches).
 * Empty `who` means universal (applicable to everyone).
 */
export function matchesNhom(who: string[][] | undefined, p: UserProfile): boolean {
  if (!who || who.length === 0) return true;
  const tags = deriveNhomTags(p);
  return who.some((andGroup) => andGroup.every((tag) => tags.has(tag)));
}

export function formatWhoLabel(who: string[][] | undefined): string {
  if (!who || who.length === 0) return '';
  return who
    .map((branch) => branch.map((t) => NHOM_LABELS[t] || t).join(' + '))
    .join(' · ');
}
