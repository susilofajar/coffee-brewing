import type { CalculatedStage, WaterBreakdown } from '../types/brewing';
import type { BrewingMode, RecipeConfig, StageConfig } from '../types/recipe';
import { roundToPrecision } from '../utils/formatting';

const NON_POUR_TYPES = new Set(['wait', 'action', 'immersion', 'press', 'finish', 'addIce', 'chill']);

function isStageActiveForMode(stage: StageConfig, mode: BrewingMode): boolean {
  if (!stage.modes || stage.modes.length === 0) return true;
  return stage.modes.includes(mode);
}

export function buildBrewingStages(
  recipe: RecipeConfig,
  coffeeDoseG: number,
  mode: BrewingMode,
  water: WaterBreakdown
): { stages: CalculatedStage[]; totalDurationSec: number } {
  const activeStages = recipe.stages.filter((s) => isStageActiveForMode(s, mode));

  // Determine scaling ratio for extraction pours when iced hot-over-ice reduces hot water
  const rawExtractionFactorSum = activeStages.reduce((sum, stage) => {
    if (
      (stage.waterRole === undefined || stage.waterRole === 'extractionWater') &&
      !NON_POUR_TYPES.has(stage.type) &&
      stage.waterFactor
    ) {
      return sum + stage.waterFactor;
    }
    return sum;
  }, 0);

  const rawExtractionMl = rawExtractionFactorSum * coffeeDoseG;
  const extractionScale =
    rawExtractionMl > 0 && water.extractionWaterMl > 0
      ? water.extractionWaterMl / rawExtractionMl
      : 1;

  let cumulativeWaterMl = 0;
  let runningStartTime = 0;
  const calculatedStages: CalculatedStage[] = [];

  activeStages.forEach((stage, index) => {
    const startTime = index === 0 ? stage.startTime : runningStartTime;
    const duration = Math.max(0, stage.duration);
    const endTime = startTime + duration;
    runningStartTime = endTime;

    let waterAmountMl = 0;
    let iceAmountG = 0;
    const role = stage.waterRole ?? (stage.type === 'addIce' ? 'coolingIce' : stage.type === 'dilute' ? 'dilutionWater' : 'extractionWater');

    if (role === 'coolingIce') {
      iceAmountG = stage.iceFactor
        ? roundToPrecision(coffeeDoseG * stage.iceFactor, 1)
        : water.coolingIceG;
    } else if (role === 'servingIce') {
      iceAmountG = stage.iceFactor
        ? roundToPrecision(coffeeDoseG * stage.iceFactor, 1)
        : water.servingIceG;
    } else if (role === 'dilutionWater') {
      waterAmountMl = stage.waterFactor
        ? roundToPrecision(coffeeDoseG * stage.waterFactor, 1)
        : water.dilutionWaterMl;
      cumulativeWaterMl = roundToPrecision(cumulativeWaterMl + waterAmountMl, 1);
    } else if (!NON_POUR_TYPES.has(stage.type) && stage.waterFactor && stage.waterFactor > 0) {
      waterAmountMl = roundToPrecision(coffeeDoseG * stage.waterFactor * extractionScale, 1);
      cumulativeWaterMl = roundToPrecision(cumulativeWaterMl + waterAmountMl, 1);
    }

    const totalLiquidTarget = roundToPrecision(water.extractionWaterMl + water.dilutionWaterMl, 1);
    const remainingWaterMl = Math.max(0, roundToPrecision(totalLiquidTarget - cumulativeWaterMl, 1));

    calculatedStages.push({
      stepNumber: index + 1,
      id: stage.id,
      name: stage.name,
      type: stage.type,
      startTime,
      endTime,
      duration,
      waterAmountMl,
      iceAmountG,
      waterRole: role,
      cumulativeWaterMl,
      remainingWaterMl,
      instruction: stage.instruction,
    });
  });

  const totalDurationSec =
    calculatedStages.length > 0
      ? calculatedStages[calculatedStages.length - 1].endTime
      : recipe.estimatedDuration;

  return { stages: calculatedStages, totalDurationSec };
}
