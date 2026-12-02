import type { CalculationInput, CalculationResult } from '../types/brewing';
import { computeWaterBreakdown, resolveActiveMode } from '../utils/calculations';
import { validateCoffeeDose } from '../utils/validation';
import { calculateIngredients } from './ingredient-engine';
import { buildBrewingStages } from './stage-engine';
import { validateRecipeConfig } from './validator';

export class RecipeCalculationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RecipeCalculationError';
  }
}

export function calculateBrew(input: CalculationInput): CalculationResult {
  const {
    recipe,
    coffeeDoseG,
    mode: requestedMode,
    enabledOptionalIds = [],
    ratioOverride,
    temperatureOverride,
  } = input;

  const recipeValidation = validateRecipeConfig(recipe);
  if (!recipeValidation.valid) {
    throw new RecipeCalculationError(
      `Konfigurasi resep tidak valid: ${recipeValidation.errors.join('; ')}`
    );
  }

  const activeMode = resolveActiveMode(recipe, requestedMode);
  const { effectiveRatio, temperatureC } = computeWaterBreakdown(
    recipe,
    coffeeDoseG,
    activeMode,
    ratioOverride,
    temperatureOverride
  );

  const doseValidation = validateCoffeeDose(coffeeDoseG, effectiveRatio, recipe.defaultDose);
  if (!doseValidation.valid) {
    throw new RecipeCalculationError(doseValidation.error ?? 'Dosis kopi tidak valid.');
  }

  const normalizedDose = doseValidation.normalizedDose;
  const finalWater = computeWaterBreakdown(recipe, normalizedDose, activeMode, ratioOverride, temperatureOverride);
  const ingredients = calculateIngredients(
    recipe,
    normalizedDose,
    activeMode,
    finalWater.breakdown,
    enabledOptionalIds
  );
  const { stages, totalDurationSec } = buildBrewingStages(
    recipe,
    normalizedDose,
    activeMode,
    finalWater.breakdown
  );

  return {
    recipeId: recipe.id,
    recipeSlug: recipe.slug,
    mode: activeMode,
    coffeeDoseG: normalizedDose,
    effectiveRatio: finalWater.effectiveRatio,
    waterTemperatureC: temperatureC,
    totalDurationSec,
    water: finalWater.breakdown,
    ingredients,
    stages,
  };
}
