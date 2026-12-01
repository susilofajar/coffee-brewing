import { describe, it, expect } from 'vitest';
import { validateRecipeConfig, validateRecipeCollection } from '../../src/engine/validator';
import { recipeService } from '../../src/services/recipe.service';
import type { RecipeConfig } from '../../src/types/recipe';

describe('Recipe Validator', () => {
  it('validates all built-in recipes with zero validation issues', () => {
    const issues = recipeService.getValidationIssues();
    expect(issues).toEqual([]);
  });

  it('rejects invalid recipe configurations', () => {
    const base = recipeService.getRecipeBySlug('v60-classic')!;
    const broken: RecipeConfig = {
      ...base,
      name: '',
      defaultDose: -5,
      ratio: 50,
      brewingModes: {
        iced: {
          enabled: true,
          method: 'hot-over-ice',
          targetWaterFactor: 15,
          hotWaterRatio: 0.7,
          iceRatio: 0.5, // sums to 1.2 != 1
        },
      },
    };

    const res = validateRecipeConfig(broken);
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(4);
  });

  it('detects duplicate IDs and slugs in collection', () => {
    const v60 = recipeService.getRecipeBySlug('v60-classic')!;
    const result = validateRecipeCollection([v60, v60]);
    expect(result.validRecipes.length).toBe(1);
    expect(result.invalidEntries.length).toBe(1);
  });
});
