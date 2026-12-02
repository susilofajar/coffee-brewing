import type { BrewingMode, RecipeConfig, StageType, WaterRole } from './recipe';

export interface WaterBreakdown {
  targetTotalMl: number;
  extractionWaterMl: number;
  dilutionWaterMl: number;
  coolingIceG: number;
  servingIceG: number;
  /** Estimated final beverage volume in ml (accounting for cooling ice melt) */
  estimatedYieldMl: number;
  iceMeltNote?: string;
}

export interface CalculatedIngredient {
  id: string;
  name: string;
  unit: string;
  amount: number;
  optional: boolean;
  enabled: boolean;
  role: WaterRole | 'coffee' | 'additive';
}

export interface CalculatedStage {
  stepNumber: number;
  id: string;
  name: string;
  type: StageType;
  startTime: number;
  endTime: number;
  duration: number;
  waterAmountMl: number;
  iceAmountG: number;
  waterRole?: WaterRole;
  cumulativeWaterMl: number;
  remainingWaterMl: number;
  instruction: string;
}

export interface CalculationResult {
  recipeId: string;
  recipeSlug: string;
  mode: BrewingMode;
  coffeeDoseG: number;
  effectiveRatio: number;
  waterTemperatureC: number;
  totalDurationSec: number;
  water: WaterBreakdown;
  ingredients: CalculatedIngredient[];
  stages: CalculatedStage[];
}

export interface CalculationInput {
  recipe: RecipeConfig;
  coffeeDoseG: number;
  mode?: BrewingMode;
  enabledOptionalIds?: string[];
  /** Optional coffee-to-water ratio override (e.g. 1:15). Applies to hot and iced modes. */
  ratioOverride?: number;
  /** Optional water temperature override in Celsius. */
  temperatureOverride?: number;
}

export interface DoseValidationResult {
  valid: boolean;
  normalizedDose: number;
  error?: string;
}
