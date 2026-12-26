export type GrindBucket = 'coarse' | 'medium-coarse' | 'medium' | 'medium-fine' | 'fine';

export interface ClickRange {
  min: number;
  max: number;
}

export interface GrinderPreset {
  id: string;
  name: string;
  kind: 'manual' | 'electric' | 'generic';
  unitLabel: string;
  /** Perkiraan posisi untuk tiap tingkat gilingan. Kosong = tidak ada angka tetap. */
  clicks: Partial<Record<GrindBucket, ClickRange>>;
  note?: string;
}

export const GRINDER_PRESETS: GrinderPreset[] = [
  {
    id: 'timemore-c2',
    name: 'Timemore C2 / C3',
    kind: 'manual',
    unitLabel: 'klik',
    clicks: {
      coarse: { min: 8, max: 10 },
      'medium-coarse': { min: 12, max: 14 },
      medium: { min: 16, max: 18 },
      'medium-fine': { min: 20, max: 23 },
      fine: { min: 26, max: 30 },
    },
    note: 'C2/C3 punya rentang klik yang lebar — mulai dari tengah rentang lalu koreksi lewat rasa.',
  },
  {
    id: 'comandante-c40',
    name: 'Comandante C40',
    kind: 'manual',
    unitLabel: 'klik',
    clicks: {
      coarse: { min: 6, max: 8 },
      'medium-coarse': { min: 10, max: 12 },
      medium: { min: 13, max: 15 },
      'medium-fine': { min: 16, max: 19 },
      fine: { min: 22, max: 26 },
    },
    note: 'C40 presisi tinggi — perubahan 1–2 klik sudah terasa signifikan.',
  },
  {
    id: '1zpresso-jx',
    name: '1Zpresso JX / J-Ultra',
    kind: 'manual',
    unitLabel: 'klik',
    clicks: {
      coarse: { min: 8, max: 10 },
      'medium-coarse': { min: 12, max: 14 },
      medium: { min: 15, max: 17 },
      'medium-fine': { min: 18, max: 21 },
      fine: { min: 24, max: 28 },
    },
    note: 'J-Ultra lebih presisi dari JX — posisi klik yang sama bisa terasa lebih halus.',
  },
  {
    id: 'eureka-mignon',
    name: 'Eureka Mignon',
    kind: 'electric',
    unitLabel: 'setelan',
    clicks: {
      coarse: { min: 2, max: 3 },
      'medium-coarse': { min: 4, max: 5 },
      medium: { min: 5, max: 6 },
      'medium-fine': { min: 6, max: 7 },
      fine: { min: 8, max: 9 },
    },
    note: 'Eureka pakai setelan makro + mikro — geser mikro untuk penyesuaian halus.',
  },
  {
    id: 'baratza-encore',
    name: 'Baratza Encore ESP',
    kind: 'electric',
    unitLabel: 'setelan',
    clicks: {
      coarse: { min: 10, max: 15 },
      'medium-coarse': { min: 20, max: 25 },
      medium: { min: 25, max: 30 },
      'medium-fine': { min: 30, max: 35 },
      fine: { min: 35, max: 40 },
    },
    note: 'Encore ESP punya 40 setelan luar — untuk espresso perlu penyesuaian collar dalam.',
  },
  {
    id: 'generic',
    name: 'Grinder Lainnya',
    kind: 'generic',
    unitLabel: 'langkah',
    clicks: {},
    note: 'Tanpa angka tetap — kalibrasi lewat rasa: under-extracted? haluskan. Over-extracted? kasarkan.',
  },
];

const BUCKET_BY_LABEL: Record<string, GrindBucket> = {
  coarse: 'coarse',
  'medium coarse': 'medium-coarse',
  'medium-coarse': 'medium-coarse',
  medium: 'medium',
  'medium fine': 'medium-fine',
  'fine-medium': 'medium-fine',
  'medium-fine': 'medium-fine',
  fine: 'fine',
};

export function normalizeGrindSize(grindSize: string | null | undefined): GrindBucket {
  const key = (grindSize ?? '').trim().toLowerCase();
  return BUCKET_BY_LABEL[key] ?? 'medium';
}

export function getGrinderPreset(id: string | null | undefined): GrinderPreset | undefined {
  if (!id) return undefined;
  return GRINDER_PRESETS.find((g) => g.id === id);
}

export function getClickRange(
  grinder: GrinderPreset | undefined,
  grindSize: string | null | undefined
): ClickRange | undefined {
  if (!grinder) return undefined;
  return grinder.clicks[normalizeGrindSize(grindSize)];
}

/** Format range dengan offset kalibrasi user. */
export function formatClickRange(
  grinder: GrinderPreset,
  range: ClickRange,
  offset = 0
): string {
  const min = Math.max(0, Math.round(range.min + offset));
  const max = Math.max(min, Math.round(range.max + offset));
  return grinder.kind === 'electric' ? `setelan ${min}–${max}` : `±${min}–${max} ${grinder.unitLabel}`;
}
