import type { BrewingMode, RecipeConfig } from '../types/recipe';
import type { WaterBreakdown } from '../types/brewing';
import { roundToPrecision } from './formatting';

/**
 * Ice-to-liquid melt estimation factor (1 g of ice ≈ 0.92 ml liquid volume contribution
 * when melted in hot-over-ice; actual yield depends on ice size, melt time, and temperature).
 */
export const ICE_MELT_VOLUME_FACTOR = 0.92;

export function resolveSupportedModes(recipe: RecipeConfig): BrewingMode[] {
  const modes: BrewingMode[] = [];
  if (recipe.brewingModes?.hot?.enabled) modes.push('hot');
  if (recipe.brewingModes?.iced?.enabled) modes.push('iced');
  if (recipe.brewingModes?.coldBrew?.enabled) modes.push('coldBrew');
  if (modes.length === 0) {
    modes.push('hot');
  }
  return modes;
}

export function resolveActiveMode(recipe: RecipeConfig, requestedMode?: BrewingMode): BrewingMode {
  const supported = resolveSupportedModes(recipe);
  if (requestedMode && supported.includes(requestedMode)) {
    return requestedMode;
  }
  if (recipe.defaultMode && supported.includes(recipe.defaultMode)) {
    return recipe.defaultMode;
  }
  return supported[0];
}

export function computeWaterBreakdown(
  recipe: RecipeConfig,
  coffeeDoseG: number,
  mode: BrewingMode,
  ratioOverride?: number,
  temperatureOverride?: number
): { breakdown: WaterBreakdown; effectiveRatio: number; temperatureC: number } {
  const modes = recipe.brewingModes;
  const safeRatioOverride = ratioOverride && ratioOverride > 0 ? ratioOverride : undefined;
  const safeTempOverride = temperatureOverride && Number.isFinite(temperatureOverride) ? temperatureOverride : undefined;

  if (mode === 'iced' && modes?.iced?.enabled) {
    const iced = modes.iced;
    const targetFactor = safeRatioOverride ?? iced.targetWaterFactor;
    const targetTotalMl = roundToPrecision(coffeeDoseG * targetFactor, 1);

    if (iced.method === 'hot-over-ice') {
      const extractionWaterMl = roundToPrecision(targetTotalMl * iced.hotWaterRatio, 1);
      const coolingIceG = roundToPrecision(targetTotalMl * iced.iceRatio, 1);
      const servingIceG = roundToPrecision(
        iced.servingIceFactor ? coffeeDoseG * iced.servingIceFactor : 0,
        1
      );
      const estimatedYieldMl = roundToPrecision(
        extractionWaterMl + coolingIceG * ICE_MELT_VOLUME_FACTOR,
        0
      );

      return {
        breakdown: {
          targetTotalMl,
          extractionWaterMl,
          dilutionWaterMl: 0,
          coolingIceG,
          servingIceG,
          estimatedYieldMl,
          iceMeltNote:
            'Estimasi volume akhir menggunakan faktor leleh es ~0.92 ml/g; hasil aktual bergantung ukuran es, suhu, dan durasi leleh.',
        },
        effectiveRatio: targetFactor,
        temperatureC: safeTempOverride ?? iced.temperature ?? recipe.temperature,
      };
    }

    // iced-serving: full extraction water, plus separate serving ice
    const extractionWaterMl = targetTotalMl;
    const servingIceG = roundToPrecision(
      coffeeDoseG * (iced.servingIceFactor ?? Math.max(1, targetFactor * iced.iceRatio)),
      1
    );

    return {
      breakdown: {
        targetTotalMl,
        extractionWaterMl,
        dilutionWaterMl: 0,
        coolingIceG: 0,
        servingIceG,
        estimatedYieldMl: extractionWaterMl,
        iceMeltNote:
          'Es penyajian dihitung terpisah dan tidak mengubah rasio air ekstraksi.',
      },
      effectiveRatio: targetFactor,
      temperatureC: safeTempOverride ?? iced.temperature ?? recipe.temperature,
    };
  }

  if (mode === 'coldBrew' && modes?.coldBrew?.enabled) {
    const cb = modes.coldBrew;
    const extractionWaterMl = roundToPrecision(coffeeDoseG * cb.extractionWaterFactor, 1);
    const dilutionWaterMl = roundToPrecision(
      cb.dilutionWaterFactor ? coffeeDoseG * cb.dilutionWaterFactor : 0,
      1
    );
    const servingIceG = roundToPrecision(
      cb.servingIceFactor ? coffeeDoseG * cb.servingIceFactor : 0,
      1
    );
    const targetTotalMl = roundToPrecision(extractionWaterMl + dilutionWaterMl, 1);

    return {
      breakdown: {
        targetTotalMl,
        extractionWaterMl,
        dilutionWaterMl,
        coolingIceG: 0,
        servingIceG,
        estimatedYieldMl: targetTotalMl,
        iceMeltNote:
          servingIceG > 0
            ? 'Air ekstraksi cold brew dan es penyajian dipisahkan agar rasio konsentrat tetap presisi.'
            : undefined,
      },
      effectiveRatio: cb.extractionWaterFactor,
      temperatureC: cb.temperature ?? 20,
    };
  }

  // Default: hot mode
  const hotFactor = safeRatioOverride ?? (modes?.hot?.enabled ? modes.hot.targetWaterFactor : recipe.ratio);
  const extractionWaterMl = roundToPrecision(coffeeDoseG * hotFactor, 1);

  return {
    breakdown: {
      targetTotalMl: extractionWaterMl,
      extractionWaterMl,
      dilutionWaterMl: 0,
      coolingIceG: 0,
      servingIceG: 0,
      estimatedYieldMl: extractionWaterMl,
    },
    effectiveRatio: hotFactor,
    temperatureC: safeTempOverride ?? modes?.hot?.temperature ?? recipe.temperature,
  };
}
