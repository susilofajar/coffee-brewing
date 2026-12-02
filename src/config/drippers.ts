export interface DripperPreset {
  id: string;
  name: string;
  shape: 'cone' | 'flat' | 'trapezoid';
  defaultRatio: number;
  grindSize: string;
  temperatureC: number;
  pourStyle: string;
}

export const DRIPPER_PRESETS: DripperPreset[] = [
  {
    id: 'v60',
    name: 'V60 (Cone)',
    shape: 'cone',
    defaultRatio: 15,
    grindSize: 'Medium Fine',
    temperatureC: 93,
    pourStyle: 'Tuang melingkar dari tengah ke luar dengan aliran stabil.',
  },
  {
    id: 'kalita-wave',
    name: 'Kalita Wave 185 (Flat Bottom)',
    shape: 'flat',
    defaultRatio: 16,
    grindSize: 'Medium',
    temperatureC: 93,
    pourStyle: 'Pulse pour di bagian tengah, pastikan filter menempel rata.',
  },
  {
    id: 'cafec-deep-27',
    name: 'Cafec Deep 27',
    shape: 'flat',
    defaultRatio: 16,
    grindSize: 'Medium',
    temperatureC: 94,
    pourStyle: 'Tuang melingkar merata untuk ekstraksi yang konsisten.',
  },
  {
    id: 'flat-bottom-generic',
    name: 'Flat Bottom Dripper',
    shape: 'flat',
    defaultRatio: 16,
    grindSize: 'Medium',
    temperatureC: 93,
    pourStyle: 'Pulse pour 3x dengan ketinggian air yang stabil.',
  },
  {
    id: 'chemex',
    name: 'Chemex',
    shape: 'trapezoid',
    defaultRatio: 16,
    grindSize: 'Medium Coarse',
    temperatureC: 94,
    pourStyle: 'Tuang konstan dan jaga tinggi air di tengah filter.',
  },
];

export function getDripperPreset(id: string | null | undefined): DripperPreset | undefined {
  if (!id) return undefined;
  return DRIPPER_PRESETS.find((d) => d.id === id);
}
