export type BrewingMode = 'hot' | 'iced' | 'coldBrew';

export type IcedMethod = 'hot-over-ice' | 'iced-serving';

export type WaterRole =
  | 'extractionWater'
  | 'dilutionWater'
  | 'coolingIce'
  | 'servingIce';

export type StageType =
  | 'pour'
  | 'bloom'
  | 'wait'
  | 'action'
  | 'immersion'
  | 'press'
  | 'finish'
  | 'addIce'
  | 'chill'
  | 'dilute';

export type RecipeCategory = 'pour-over' | 'immersion' | 'pressure' | 'traditional';

export type RecipeDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface IngredientConfig {
  id: string;
  name: string;
  unit: 'g' | 'ml' | 'pcs' | 'tsp' | 'tbsp';
  factor: number;
  role?: WaterRole | 'coffee' | 'additive';
  optional?: boolean;
  defaultEnabled?: boolean;
  modes?: BrewingMode[];
}

export interface StageConfig {
  id: string;
  name: string;
  type: StageType;
  startTime: number;
  duration: number;
  waterFactor?: number;
  waterRole?: WaterRole;
  iceFactor?: number;
  modes?: BrewingMode[];
  instruction: string;
}

export interface HotModeConfig {
  enabled: boolean;
  targetWaterFactor: number;
  temperature?: number;
}

export interface IcedModeConfig {
  enabled: boolean;
  method: IcedMethod;
  targetWaterFactor: number;
  hotWaterRatio: number;
  iceRatio: number;
  servingIceFactor?: number;
  temperature?: number;
  notes?: string;
}

export interface ColdBrewModeConfig {
  enabled: boolean;
  extractionWaterFactor: number;
  dilutionWaterFactor?: number;
  servingIceFactor?: number;
  temperature?: number;
  steepHours?: number;
  notes?: string;
}

export interface BrewingModesConfig {
  hot?: HotModeConfig;
  iced?: IcedModeConfig;
  coldBrew?: ColdBrewModeConfig;
}

export interface RecipeConfig {
  schemaVersion: string;
  version: string;
  createdAt: string;
  updatedAt: string;
  id: string;
  slug: string;
  name: string;
  method: string;
  category: RecipeCategory;
  difficulty: RecipeDifficulty;
  featured?: boolean;
  description: string;
  defaultDose: number;
  ratio: number;
  temperature: number;
  grindSize: string;
  equipment: string[];
  estimatedDuration: number;
  tags: string[];
  notes?: string[];
  image?: string;
  defaultMode?: BrewingMode;
  brewingModes?: BrewingModesConfig;
  ingredients: IngredientConfig[];
  stages: StageConfig[];
}
