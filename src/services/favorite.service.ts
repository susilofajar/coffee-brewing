import type { FavoriteEntry } from '../types/storage';
import { storageService } from './storage.service';

const FAVORITES_KEY = 'cbl_favorites_v1';

export const favoriteService = {
  getAll(): FavoriteEntry[] {
    return storageService.getItem<FavoriteEntry[]>(FAVORITES_KEY, []).value;
  },

  isFavorite(slug: string): boolean {
    return this.getAll().some((item) => item.slug === slug);
  },

  add(slug: string): FavoriteEntry[] {
    const current = this.getAll();
    if (current.some((item) => item.slug === slug)) {
      return current;
    }
    const next: FavoriteEntry[] = [{ slug, savedAt: new Date().toISOString() }, ...current];
    storageService.setItem(FAVORITES_KEY, next);
    return next;
  },

  remove(slug: string): FavoriteEntry[] {
    const next = this.getAll().filter((item) => item.slug !== slug);
    storageService.setItem(FAVORITES_KEY, next);
    return next;
  },

  toggle(slug: string): { isFavorite: boolean; favorites: FavoriteEntry[] } {
    if (this.isFavorite(slug)) {
      return { isFavorite: false, favorites: this.remove(slug) };
    }
    return { isFavorite: true, favorites: this.add(slug) };
  },
};
