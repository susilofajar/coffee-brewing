import type { RecipeConfig, StageType } from '../types/recipe';

const VALID_STAGE_TYPES: ReadonlySet<StageType> = new Set([
  'pour',
  'bloom',
  'wait',
  'action',
  'immersion',
  'press',
  'finish',
  'addIce',
  'chill',
  'dilute',
]);

const VALID_UNITS = new Set(['g', 'ml', 'pcs', 'tsp', 'tbsp']);

export interface RecipeValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateRecipeConfig(recipe: RecipeConfig): RecipeValidationResult {
  const errors: string[] = [];

  if (!recipe || typeof recipe !== 'object') {
    return { valid: false, errors: ['Konfigurasi resep tidak ditemukan.'] };
  }

  if (!recipe.id || typeof recipe.id !== 'string' || !recipe.id.trim()) {
    errors.push('Recipe ID wajib diisi.');
  }

  if (!recipe.slug || typeof recipe.slug !== 'string' || !recipe.slug.trim()) {
    errors.push('Recipe slug wajib diisi.');
  }

  if (!recipe.name || typeof recipe.name !== 'string' || !recipe.name.trim()) {
    errors.push('Nama resep tidak boleh kosong.');
  }

  if (!Number.isFinite(recipe.defaultDose) || recipe.defaultDose <= 0) {
    errors.push('Default dose harus lebih besar dari nol.');
  }

  if (!Number.isFinite(recipe.ratio) || recipe.ratio < 1 || recipe.ratio > 30) {
    errors.push('Rasio kopi dan air harus berada di antara 1 dan 30.');
  }

  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
    errors.push('Resep harus memiliki minimal satu bahan.');
  } else {
    const ingIds = new Set<string>();
    for (const ing of recipe.ingredients) {
      if (!ing.id || ingIds.has(ing.id)) {
        errors.push(`Ingredient ID tidak valid atau duplikat: ${ing.id}`);
      }
      ingIds.add(ing.id);

      if (!VALID_UNITS.has(ing.unit)) {
        errors.push(`Unit bahan tidak valid pada ${ing.id}: ${ing.unit}`);
      }

      if (!Number.isFinite(ing.factor) || ing.factor < 0) {
        errors.push(`Factor bahan tidak valid pada ${ing.id}`);
      }
    }
  }

  if (!Array.isArray(recipe.stages) || recipe.stages.length === 0) {
    errors.push('Resep harus memiliki minimal satu tahapan brewing.');
  } else {
    const stageIds = new Set<string>();
    for (const stage of recipe.stages) {
      if (!stage.id || stageIds.has(stage.id)) {
        errors.push(`Stage ID tidak valid atau duplikat: ${stage.id}`);
      }
      stageIds.add(stage.id);

      if (!VALID_STAGE_TYPES.has(stage.type)) {
        errors.push(`Stage type tidak dikenali pada ${stage.id}: ${stage.type}`);
      }

      if (!Number.isFinite(stage.duration) || stage.duration < 0) {
        errors.push(`Durasi stage tidak boleh negatif pada ${stage.id}`);
      }

      if (!Number.isFinite(stage.startTime) || stage.startTime < 0) {
        errors.push(`Start time stage tidak valid pada ${stage.id}`);
      }

      if (stage.waterFactor !== undefined && (!Number.isFinite(stage.waterFactor) || stage.waterFactor < 0)) {
        errors.push(`waterFactor tidak valid pada ${stage.id}`);
      }

      if (stage.iceFactor !== undefined && (!Number.isFinite(stage.iceFactor) || stage.iceFactor < 0)) {
        errors.push(`iceFactor tidak valid pada ${stage.id}`);
      }

      if (!stage.instruction || !stage.instruction.trim()) {
        errors.push(`Instruksi wajib diisi pada stage ${stage.id}`);
      }
    }
  }

  // Validate brewing modes
  if (recipe.brewingModes?.hot?.enabled) {
    const hot = recipe.brewingModes.hot;
    if (!Number.isFinite(hot.targetWaterFactor) || hot.targetWaterFactor <= 0) {
      errors.push('targetWaterFactor mode hot harus lebih besar dari nol.');
    }
  }

  if (recipe.brewingModes?.iced?.enabled) {
    const iced = recipe.brewingModes.iced;
    if (!Number.isFinite(iced.targetWaterFactor) || iced.targetWaterFactor <= 0) {
      errors.push('targetWaterFactor mode iced harus lebih besar dari nol.');
    }
    if (!Number.isFinite(iced.hotWaterRatio) || iced.hotWaterRatio < 0) {
      errors.push('hotWaterRatio tidak valid.');
    }
    if (!Number.isFinite(iced.iceRatio) || iced.iceRatio < 0) {
      errors.push('iceRatio tidak valid.');
    }
    if (iced.method === 'hot-over-ice') {
      const sum = iced.hotWaterRatio + iced.iceRatio;
      if (Math.abs(sum - 1) > 0.01) {
        errors.push(`Pembagian hotWaterRatio + iceRatio harus sama dengan 1 (saat ini: ${sum}).`);
      }
    }
    if (iced.servingIceFactor !== undefined && iced.servingIceFactor < 0) {
      errors.push('servingIceFactor tidak boleh negatif.');
    }
  }

  if (recipe.brewingModes?.coldBrew?.enabled) {
    const cb = recipe.brewingModes.coldBrew;
    if (!Number.isFinite(cb.extractionWaterFactor) || cb.extractionWaterFactor <= 0) {
      errors.push('extractionWaterFactor mode coldBrew harus lebih besar dari nol.');
    }
    if (cb.dilutionWaterFactor !== undefined && cb.dilutionWaterFactor < 0) {
      errors.push('dilutionWaterFactor tidak boleh negatif.');
    }
    if (cb.servingIceFactor !== undefined && cb.servingIceFactor < 0) {
      errors.push('servingIceFactor mode coldBrew tidak boleh negatif.');
    }
  }

  // Validate extraction water stage allocation for active hot mode (when stages specify waterFactor)
  const hotStages = (recipe.stages || []).filter(
    (s) => (!s.modes || s.modes.includes('hot')) && (s.waterRole === undefined || s.waterRole === 'extractionWater')
  );
  const hotStageWaterFactorSum = hotStages.reduce((acc, s) => acc + (s.waterFactor ?? 0), 0);
  if (hotStageWaterFactorSum > 0) {
    const expectedHotFactor = recipe.brewingModes?.hot?.enabled
      ? recipe.brewingModes.hot.targetWaterFactor
      : recipe.ratio;
    if (Math.abs(hotStageWaterFactorSum - expectedHotFactor) > 0.1) {
      errors.push(
        `Total waterFactor tahap hot (${hotStageWaterFactorSum}) tidak sesuai target rasio (${expectedHotFactor}).`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateRecipeCollection(recipes: RecipeConfig[]): {
  validRecipes: RecipeConfig[];
  invalidEntries: { id: string; errors: string[] }[];
} {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const validRecipes: RecipeConfig[] = [];
  const invalidEntries: { id: string; errors: string[] }[] = [];

  for (const recipe of recipes) {
    const res = validateRecipeConfig(recipe);
    const errors = [...res.errors];

    if (seenIds.has(recipe.id)) {
      errors.push(`Duplicate recipe ID: ${recipe.id}`);
    }
    if (seenSlugs.has(recipe.slug)) {
      errors.push(`Duplicate recipe slug: ${recipe.slug}`);
    }

    if (errors.length === 0) {
      seenIds.add(recipe.id);
      seenSlugs.add(recipe.slug);
      validRecipes.push(recipe);
    } else {
      invalidEntries.push({ id: recipe.id || 'unknown', errors });
    }
  }

  return { validRecipes, invalidEntries };
}
