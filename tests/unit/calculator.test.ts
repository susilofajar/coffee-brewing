import { describe, it, expect } from 'vitest';
import { calculateBrew, RecipeCalculationError } from '../../src/engine/calculator';
import { recipeService } from '../../src/services/recipe.service';
import type { RecipeConfig } from '../../src/types/recipe';

describe('Calculation Engine', () => {
  const recipes = recipeService.getAllRecipes();
  const v60 = recipeService.getRecipeBySlug('v60-classic')!;
  const japaneseIced = recipeService.getRecipeBySlug('japanese-iced-coffee')!;
  const tubruk = recipeService.getRecipeBySlug('kopi-tubruk')!;
  const coldBrew = recipeService.getRecipeBySlug('cold-brew-concentrate')!;

  it('calculates all built-in recipes without error', () => {
    expect(recipes.length).toBeGreaterThanOrEqual(9);
    for (const recipe of recipes) {
      const result = calculateBrew({ recipe, coffeeDoseG: recipe.defaultDose });
      expect(result.water.targetTotalMl).toBeGreaterThan(0);
      expect(Number.isFinite(result.water.targetTotalMl)).toBe(true);
      expect(result.stages.length).toBeGreaterThan(0);
    }
  });

  it('calculates V60 Classic hot brew accurately (15g at 1:15 = 225 ml)', () => {
    const result = calculateBrew({
      recipe: v60,
      coffeeDoseG: 15,
      mode: 'hot',
    });

    expect(result.mode).toBe('hot');
    expect(result.water.targetTotalMl).toBe(225);
    expect(result.water.extractionWaterMl).toBe(225);
    expect(result.water.coolingIceG).toBe(0);
    expect(result.water.servingIceG).toBe(0);

    // Stages: Bloom (45ml), First Pour (90ml), Second Pour (90ml), Drawdown (0ml)
    expect(result.stages.length).toBe(4);
    expect(result.stages[0].waterAmountMl).toBe(45);
    expect(result.stages[0].cumulativeWaterMl).toBe(45);
    expect(result.stages[1].waterAmountMl).toBe(90);
    expect(result.stages[1].cumulativeWaterMl).toBe(135);
    expect(result.stages[2].waterAmountMl).toBe(90);
    expect(result.stages[2].cumulativeWaterMl).toBe(225);
    expect(result.stages[3].waterAmountMl).toBe(0);
    expect(result.stages[3].cumulativeWaterMl).toBe(225);
    expect(result.stages[3].remainingWaterMl).toBe(0);
  });

  it('calculates Japanese Iced Coffee hot-over-ice without double counting', () => {
    const result = calculateBrew({
      recipe: japaneseIced,
      coffeeDoseG: 20,
      mode: 'iced',
    });

    expect(result.mode).toBe('iced');
    expect(result.water.targetTotalMl).toBe(300); // 20 * 15
    expect(result.water.extractionWaterMl).toBe(180); // 60%
    expect(result.water.coolingIceG).toBe(120); // 40%
    expect(result.water.servingIceG).toBe(40); // 20 * 2 separate serving ice

    // Extraction stages must sum to 180ml (60% of 300ml), not 300ml!
    const totalStageWater = result.stages.reduce((s, st) => s + st.waterAmountMl, 0);
    expect(totalStageWater).toBeCloseTo(180, 1);

    // Cooling ice and serving ice stages are present
    const coolingIceStage = result.stages.find((s) => s.waterRole === 'coolingIce');
    const servingIceStage = result.stages.find((s) => s.waterRole === 'servingIce');
    expect(coolingIceStage?.iceAmountG).toBe(120);
    expect(servingIceStage?.iceAmountG).toBe(40);
  });

  it('caps bloom at 50ml and adds extra pour stages for the surplus', () => {
    // V60 at 30g: bloom factor 3 -> 90ml raw, capped to 50ml; surplus 40ml becomes an extra pour
    const result = calculateBrew({
      recipe: v60,
      coffeeDoseG: 30,
      mode: 'hot',
    });

    const bloom = result.stages.find((s) => s.type === 'bloom');
    expect(bloom?.waterAmountMl).toBe(50);

    // Original pours keep their proportional amounts; surplus becomes a new pour stage
    const extraPour = result.stages.find((s) => s.id === 'extra-pour-1');
    expect(extraPour?.waterAmountMl).toBe(40);
    expect(extraPour?.type).toBe('pour');

    const totalStageWater = result.stages.reduce((sum, st) => sum + st.waterAmountMl, 0);
    expect(totalStageWater).toBeCloseTo(result.water.extractionWaterMl, 1);
    expect(result.stages[result.stages.length - 1].remainingWaterMl).toBe(0);
  });

  it('scales bloom water proportionally with the ratio override', () => {
    // V60 15g @ 1:14 -> extraction 210ml, bloom = 3/15 * 210 = 42ml (under the 50ml cap)
    const result = calculateBrew({
      recipe: v60,
      coffeeDoseG: 15,
      mode: 'hot',
      ratioOverride: 14,
    });

    const bloom = result.stages.find((s) => s.type === 'bloom');
    expect(bloom?.waterAmountMl).toBe(42);

    const totalStageWater = result.stages.reduce((sum, st) => sum + st.waterAmountMl, 0);
    expect(totalStageWater).toBeCloseTo(result.water.extractionWaterMl, 1);
  });

  it('separates extraction water, dilution water, and serving ice for Cold Brew', () => {
    const result = calculateBrew({
      recipe: coldBrew,
      coffeeDoseG: 50,
      mode: 'coldBrew',
    });

    expect(result.mode).toBe('coldBrew');
    expect(result.water.extractionWaterMl).toBe(400); // 50 * 8
    expect(result.water.dilutionWaterMl).toBe(200); // 50 * 4
    expect(result.water.targetTotalMl).toBe(600);
    expect(result.water.coolingIceG).toBe(0);
    expect(result.water.servingIceG).toBe(150); // 50 * 3
  });

  it('processes optional ingredients (Kopi Tubruk sugar toggle)', () => {
    const withoutSugar = calculateBrew({
      recipe: tubruk,
      coffeeDoseG: 15,
      enabledOptionalIds: [],
    });
    const sugarOff = withoutSugar.ingredients.find((i) => i.id === 'sugar');
    expect(sugarOff?.enabled).toBe(false);
    expect(sugarOff?.amount).toBe(0);

    const withSugar = calculateBrew({
      recipe: tubruk,
      coffeeDoseG: 15,
      enabledOptionalIds: ['sugar'],
    });
    const sugarOn = withSugar.ingredients.find((i) => i.id === 'sugar');
    expect(sugarOn?.enabled).toBe(true);
    expect(sugarOn?.amount).toBe(7.5);
  });

  it('rejects zero, negative, NaN, and excessive doses', () => {
    expect(() => calculateBrew({ recipe: v60, coffeeDoseG: 0 })).toThrow(RecipeCalculationError);
    expect(() => calculateBrew({ recipe: v60, coffeeDoseG: -10 })).toThrow(RecipeCalculationError);
    expect(() => calculateBrew({ recipe: v60, coffeeDoseG: Number.NaN })).toThrow(
      RecipeCalculationError
    );
    expect(() => calculateBrew({ recipe: v60, coffeeDoseG: Number.POSITIVE_INFINITY })).toThrow(
      RecipeCalculationError
    );
    expect(() => calculateBrew({ recipe: v60, coffeeDoseG: 1500 })).toThrow(RecipeCalculationError);
  });

  it('does not produce NaN or Infinity for decimal doses', () => {
    const result = calculateBrew({ recipe: v60, coffeeDoseG: 12.5 });
    expect(result.water.targetTotalMl).toBe(187.5);
    expect(Number.isFinite(result.water.estimatedYieldMl)).toBe(true);
  });

  it('works generically with a custom recipe config without modifying engine', () => {
    const customRecipe: RecipeConfig = {
      schemaVersion: '1.0.0',
      version: '1.0.0',
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
      id: 'custom-drip',
      slug: 'custom-drip',
      name: 'Custom Drip',
      method: 'Dripper',
      category: 'pour-over',
      difficulty: 'beginner',
      description: 'Test generic engine',
      defaultDose: 10,
      ratio: 12,
      temperature: 92,
      grindSize: 'Medium',
      equipment: ['Dripper'],
      estimatedDuration: 90,
      tags: ['test'],
      ingredients: [
        { id: 'coffee', name: 'Coffee', unit: 'g', factor: 1, role: 'coffee' },
        { id: 'water', name: 'Water', unit: 'ml', factor: 12, role: 'extractionWater' },
      ],
      stages: [
        {
          id: 'single-pour',
          name: 'Pour',
          type: 'pour',
          startTime: 0,
          duration: 90,
          waterFactor: 12,
          instruction: 'Pour all water.',
        },
      ],
    };

    const res = calculateBrew({ recipe: customRecipe, coffeeDoseG: 20 });
    expect(res.water.targetTotalMl).toBe(240);
    expect(res.stages[0].waterAmountMl).toBe(240);
  });

  it('applies ratio and temperature overrides for hot pour-over', () => {
    const result = calculateBrew({
      recipe: v60,
      coffeeDoseG: 15,
      mode: 'hot',
      ratioOverride: 17,
      temperatureOverride: 95,
    });

    expect(result.effectiveRatio).toBe(17);
    expect(result.waterTemperatureC).toBe(95);
    expect(result.water.targetTotalMl).toBe(255);

    const totalStageWater = result.stages.reduce((sum, st) => sum + st.waterAmountMl, 0);
    expect(totalStageWater).toBeCloseTo(255, 1);
  });

  it('applies ratio override to iced mode target water', () => {
    const result = calculateBrew({
      recipe: japaneseIced,
      coffeeDoseG: 20,
      mode: 'iced',
      ratioOverride: 16,
    });

    expect(result.effectiveRatio).toBe(16);
    expect(result.water.targetTotalMl).toBe(320);
    expect(result.water.extractionWaterMl).toBe(192);
    expect(result.water.coolingIceG).toBe(128);
  });
});
