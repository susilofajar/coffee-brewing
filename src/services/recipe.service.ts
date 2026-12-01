import type { RecipeConfig } from '../types/recipe';
import type { GuideTopic } from '../types/guide';
import { validateRecipeCollection } from '../engine/validator';

import v60Classic from '../data/recipes/v60-classic.json';
import japaneseIced from '../data/recipes/japanese-iced-coffee.json';
import kalitaWave from '../data/recipes/kalita-wave.json';
import chemexClassic from '../data/recipes/chemex-classic.json';
import frenchPress from '../data/recipes/french-press.json';
import aeropressStandard from '../data/recipes/aeropress-standard.json';
import mokaPot from '../data/recipes/moka-pot.json';
import kopiTubruk from '../data/recipes/kopi-tubruk.json';
import coldBrewConcentrate from '../data/recipes/cold-brew-concentrate.json';
import guidesData from '../data/guides/guides.json';

const rawRecipes = [
  v60Classic,
  japaneseIced,
  kopiTubruk,
  coldBrewConcentrate,
  aeropressStandard,
  kalitaWave,
  chemexClassic,
  frenchPress,
  mokaPot,
] as RecipeConfig[];

const validated = validateRecipeCollection(rawRecipes);

export const recipeService = {
  getAllRecipes(): RecipeConfig[] {
    return validated.validRecipes;
  },

  getFeaturedRecipes(): RecipeConfig[] {
    return validated.validRecipes.filter((r) => r.featured);
  },

  getRecipeBySlug(slug: string): RecipeConfig | undefined {
    return validated.validRecipes.find((r) => r.slug === slug);
  },

  getValidationIssues(): { id: string; errors: string[] }[] {
    return validated.invalidEntries;
  },

  getAllMethods(): string[] {
    return Array.from(new Set(validated.validRecipes.map((r) => r.method)));
  },

  getAllGuides(): GuideTopic[] {
    return guidesData as GuideTopic[];
  },
};
