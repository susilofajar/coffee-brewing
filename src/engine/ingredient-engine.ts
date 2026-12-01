import type { CalculatedIngredient, WaterBreakdown } from '../types/brewing';
import type { BrewingMode, RecipeConfig } from '../types/recipe';
import { roundToPrecision } from '../utils/formatting';

export function calculateIngredients(
  recipe: RecipeConfig,
  coffeeDoseG: number,
  mode: BrewingMode,
  water: WaterBreakdown,
  enabledOptionalIds: string[] = []
): CalculatedIngredient[] {
  const enabledSet = new Set(enabledOptionalIds);
  const result: CalculatedIngredient[] = [];

  for (const ing of recipe.ingredients) {
    if (ing.modes && ing.modes.length > 0 && !ing.modes.includes(mode)) {
      continue;
    }

    const isOptional = Boolean(ing.optional);
    const isEnabled = isOptional
      ? enabledSet.has(ing.id) || (enabledOptionalIds.length === 0 && Boolean(ing.defaultEnabled))
      : true;

    const role = ing.role ?? (ing.id === 'coffee' ? 'coffee' : ing.id === 'water' ? 'extractionWater' : 'additive');

    let amount: number;
    if (role === 'coffee') {
      amount = roundToPrecision(coffeeDoseG * ing.factor, 1);
    } else if (role === 'extractionWater') {
      amount = water.extractionWaterMl;
    } else if (role === 'dilutionWater') {
      amount = water.dilutionWaterMl;
    } else if (role === 'coolingIce') {
      amount = water.coolingIceG;
    } else if (role === 'servingIce') {
      amount = water.servingIceG;
    } else {
      amount = isEnabled ? roundToPrecision(coffeeDoseG * ing.factor, 1) : 0;
    }

    if (role === 'coolingIce' && amount <= 0) continue;
    if (role === 'servingIce' && amount <= 0) continue;
    if (role === 'dilutionWater' && amount <= 0) continue;

    result.push({
      id: ing.id,
      name: ing.name,
      unit: ing.unit,
      amount,
      optional: isOptional,
      enabled: isEnabled,
      role,
    });
  }

  // Ensure coolingIce / servingIce / dilutionWater are surfaced if configured in brewingModes
  // even when not explicitly listed in recipe.ingredients
  const hasRole = (r: string) => result.some((item) => item.role === r);

  if (water.coolingIceG > 0 && !hasRole('coolingIce')) {
    result.push({
      id: 'cooling-ice',
      name: 'Es Batu (Pendingin)',
      unit: 'g',
      amount: water.coolingIceG,
      optional: false,
      enabled: true,
      role: 'coolingIce',
    });
  }

  if (water.dilutionWaterMl > 0 && !hasRole('dilutionWater')) {
    result.push({
      id: 'dilution-water',
      name: 'Air Dingin (Pengencer)',
      unit: 'ml',
      amount: water.dilutionWaterMl,
      optional: false,
      enabled: true,
      role: 'dilutionWater',
    });
  }

  if (water.servingIceG > 0 && !hasRole('servingIce')) {
    result.push({
      id: 'serving-ice',
      name: 'Es Batu (Penyajian)',
      unit: 'g',
      amount: water.servingIceG,
      optional: false,
      enabled: true,
      role: 'servingIce',
    });
  }

  return result;
}
