import type { CalculatedStage, WaterBreakdown } from '../types/brewing';
import type { BrewingMode, RecipeConfig, StageConfig } from '../types/recipe';
import { roundToPrecision } from '../utils/formatting';

const NON_POUR_TYPES = new Set(['wait', 'action', 'immersion', 'press', 'finish', 'addIce', 'chill']);
const MAX_BLOOM_WATER_ML = 50;
const MAX_EXTRA_POUR_ML = 150;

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

  const prepared = activeStages.map((stage) => {
    const role =
      stage.waterRole ??
      (stage.type === 'addIce'
        ? 'coolingIce'
        : stage.type === 'dilute'
          ? 'dilutionWater'
          : 'extractionWater');

    let waterAmountMl = 0;
    let iceAmountG = 0;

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
    } else if (!NON_POUR_TYPES.has(stage.type) && stage.waterFactor && stage.waterFactor > 0) {
      waterAmountMl = roundToPrecision(coffeeDoseG * stage.waterFactor * extractionScale, 1);
    }

    return { stage, role, waterAmountMl, iceAmountG };
  });

  const pourRecipients = prepared.filter(
    (p) =>
      p.stage.type !== 'bloom' &&
      p.waterAmountMl > 0 &&
      !NON_POUR_TYPES.has(p.stage.type) &&
      p.role === 'extractionWater'
  );

  let cappedDeficit = 0;
  if (pourRecipients.length > 0) {
    prepared.forEach((p) => {
      if (p.stage.type === 'bloom' && p.waterAmountMl > MAX_BLOOM_WATER_ML) {
        cappedDeficit = roundToPrecision(cappedDeficit + p.waterAmountMl - MAX_BLOOM_WATER_ML, 1);
        p.waterAmountMl = MAX_BLOOM_WATER_ML;
      }
    });
  }

  // Turn the capped bloom surplus into additional pour stages so no single
  // pour exceeds a dripper-friendly volume
  if (cappedDeficit > 0) {
    const extraPourCount = Math.max(1, Math.ceil(cappedDeficit / MAX_EXTRA_POUR_ML));
    const perPour = cappedDeficit / extraPourCount;
    const lastPour = pourRecipients[pourRecipients.length - 1];
    const pourDuration = Math.max(15, lastPour?.stage.duration ?? 30);
    const basePourIndex = prepared.filter((p) => p.stage.type === 'pour').length;

    const extras = Array.from({ length: extraPourCount }, (_, i) => {
      const amount =
        i === extraPourCount - 1
          ? roundToPrecision(cappedDeficit - perPour * (extraPourCount - 1), 1)
          : roundToPrecision(perPour, 1);
      return {
        stage: {
          id: `extra-pour-${i + 1}`,
          name: `Tuangan ${basePourIndex + i + 1}`,
          type: 'pour' as const,
          startTime: 0,
          duration: pourDuration,
          waterFactor: 0,
          waterRole: 'extractionWater' as const,
          instruction:
            'Tuang air panas secara perlahan dan stabil untuk melengkapi takaran seduhan.',
        },
        role: 'extractionWater' as const,
        waterAmountMl: amount,
        iceAmountG: 0,
      };
    });

    const insertAt = lastPour ? prepared.lastIndexOf(lastPour) + 1 : prepared.length;
    prepared.splice(insertAt, 0, ...extras);
  }

  let cumulativeWaterMl = 0;
  let runningStartTime = 0;
  const totalLiquidTarget = roundToPrecision(water.extractionWaterMl + water.dilutionWaterMl, 1);

  const calculatedStages: CalculatedStage[] = prepared.map(
    ({ stage, role, waterAmountMl, iceAmountG }, index) => {
      const startTime = index === 0 ? stage.startTime : runningStartTime;
      const duration = Math.max(0, stage.duration);
      const endTime = startTime + duration;
      runningStartTime = endTime;
      cumulativeWaterMl = roundToPrecision(cumulativeWaterMl + waterAmountMl, 1);
      const remainingWaterMl = Math.max(0, roundToPrecision(totalLiquidTarget - cumulativeWaterMl, 1));

      return {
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
      };
    }
  );

  const totalDurationSec =
    calculatedStages.length > 0
      ? calculatedStages[calculatedStages.length - 1].endTime
      : recipe.estimatedDuration;

  return { stages: calculatedStages, totalDurationSec };
}
