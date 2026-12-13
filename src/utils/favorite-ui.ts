import { favoriteService } from '../services/favorite.service';

let listenerAttached = false;
let currentOnToggle: ((slug: string, isFavorite: boolean) => void) | undefined;

export function syncFavoriteButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-fav-slug]');
  buttons.forEach((btn) => {
    const slug = btn.dataset.favSlug;
    if (!slug) return;
    const fav = favoriteService.isFavorite(slug);
    btn.setAttribute('aria-pressed', String(fav));
    btn.classList.toggle('text-[#b77945]', fav);
    btn.classList.toggle('text-[#b8a892]', !fav);
    const icon = btn.querySelector('.fav-heart-icon');
    if (icon) {
      icon.setAttribute('fill', fav ? 'currentColor' : 'none');
    }
  });
}

export function initFavoriteButtons(onToggle?: (slug: string, isFavorite: boolean) => void): void {
  currentOnToggle = onToggle;
  syncFavoriteButtons();

  if (listenerAttached) return;
  listenerAttached = true;

  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-fav-slug]');
    if (!target) return;
    const slug = target.dataset.favSlug;
    if (!slug) return;

    const { isFavorite } = favoriteService.toggle(slug);
    syncFavoriteButtons();
    currentOnToggle?.(slug, isFavorite);

    const toast = (window as unknown as { showKopiToast?: (m: string) => void }).showKopiToast;
    toast?.(isFavorite ? 'Resep disimpan ke Favorit' : 'Resep dihapus dari Favorit');
  });
}
