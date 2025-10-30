const STORAGE_KEY = 'favorites';

export type FavoriteMap = Record<string, boolean>;

export function getFavorites(): FavoriteMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as FavoriteMap) : {};
  } catch {
    return {};
  }
}

export function toggleFavorite(id: string): FavoriteMap {
  const map = getFavorites();
  if (map[id]) delete map[id];
  else map[id] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  return map;
}

export function isFavorite(id: string): boolean {
  return !!getFavorites()[id];
}

export function clearFavorites() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}


