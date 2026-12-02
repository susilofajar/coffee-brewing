import type { BrewingHistoryEntry, CustomBrewConfig, RecentRecipeEntry } from '../types/storage';
import type { BrewingMode } from '../types/recipe';
import { storageService } from './storage.service';

const RECENT_KEY = 'cbl_recent_recipes_v1';
const CONFIG_KEY = 'cbl_custom_configs_v1';
const HISTORY_KEY = 'cbl_brewing_history_v1';

export const historyService = {
  getRecentRecipes(): RecentRecipeEntry[] {
    return storageService.getItem<RecentRecipeEntry[]>(RECENT_KEY, []).value;
  },

  recordRecipeView(slug: string): void {
    const filtered = this.getRecentRecipes().filter((r) => r.slug !== slug);
    const next: RecentRecipeEntry[] = [
      { slug, viewedAt: new Date().toISOString() },
      ...filtered,
    ].slice(0, 6);
    storageService.setItem(RECENT_KEY, next);
  },

  getSavedConfig(slug: string): CustomBrewConfig | undefined {
    const all = storageService.getItem<Record<string, CustomBrewConfig>>(CONFIG_KEY, {}).value;
    return all[slug];
  },

  saveConfig(
    slug: string,
    doseG: number,
    mode: BrewingMode,
    enabledOptionalIds: string[],
    ratioOverride?: number,
    dripperId?: string | null,
    temperatureOverride?: number
  ): void {
    const all = storageService.getItem<Record<string, CustomBrewConfig>>(CONFIG_KEY, {}).value;
    all[slug] = {
      slug,
      doseG,
      mode,
      enabledOptionalIds,
      ratioOverride,
      dripperId,
      temperatureOverride,
      updatedAt: new Date().toISOString(),
    };
    storageService.setItem(CONFIG_KEY, all);
  },

  getBrewingHistory(): BrewingHistoryEntry[] {
    return storageService.getItem<BrewingHistoryEntry[]>(HISTORY_KEY, []).value;
  },

  recordBrewSession(entry: Omit<BrewingHistoryEntry, 'id' | 'completedAt'>): void {
    const current = this.getBrewingHistory();
    const newEntry: BrewingHistoryEntry = {
      ...entry,
      id: `${entry.slug}-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    storageService.setItem(HISTORY_KEY, [newEntry, ...current].slice(0, 20));
  },

  removeBrewSession(id: string): BrewingHistoryEntry[] {
    const next = this.getBrewingHistory().filter((item) => item.id !== id);
    storageService.setItem(HISTORY_KEY, next);
    return next;
  },

  clearBrewingHistory(): void {
    storageService.setItem(HISTORY_KEY, []);
  },
};
