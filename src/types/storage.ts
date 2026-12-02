import type { ThemeId } from '../config/app.config';
import type { BrewingMode } from './recipe';

export interface FavoriteEntry {
  slug: string;
  savedAt: string;
}

export interface RecentRecipeEntry {
  slug: string;
  viewedAt: string;
}

export interface CustomBrewConfig {
  slug: string;
  doseG: number;
  mode: BrewingMode;
  enabledOptionalIds: string[];
  ratioOverride?: number;
  dripperId?: string | null;
  temperatureOverride?: number;
  updatedAt: string;
}

export interface BrewingHistoryEntry {
  id: string;
  slug: string;
  recipeName: string;
  mode: BrewingMode;
  doseG: number;
  totalWaterMl: number;
  durationSec: number;
  completedAt: string;
}

export interface UserPreferences {
  theme: ThemeId;
  soundEnabled: boolean;
}
