import { Injectable } from '@angular/core';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly USERNAME_KEY = 'app_username';
  private readonly FAVORITES_KEY = 'app_favorites';
  private readonly READ_LIST_KEY = 'app_read_list';

  // Usuario
  setUsername(username: string): void {
    localStorage.setItem(this.USERNAME_KEY, username);
  }

  getUsername(): string {
    return localStorage.getItem(this.USERNAME_KEY) || '';
  }

  // Favoritos
  saveFavorite(item: Item): void {
    const favorites = this.getFavorites();
    if (!favorites.some(fav => fav.id === item.id)) {
      favorites.push({ ...item, isFavorite: true });
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
    }
  }

  getFavorites(): Item[] {
    const favs = localStorage.getItem(this.FAVORITES_KEY);
    return favs ? JSON.parse(favs) : [];
  }

  removeFavorite(itemId: number): void {
    let favorites = this.getFavorites();
    favorites = favorites.filter(fav => fav.id !== itemId);
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
  }

  isFavorite(itemId: number): boolean {
    const favorites = this.getFavorites();
    return favorites.some(fav => fav.id === itemId);
  }

  // Lista de lectura (local, no Redux)
  saveToReadList(item: Item): void {
    const readList = this.getReadList();
    if (!readList.some(readItem => readItem.id === item.id)) {
      readList.push({ ...item, read: true });
      localStorage.setItem(this.READ_LIST_KEY, JSON.stringify(readList));
    }
  }

  getReadList(): Item[] {
    const list = localStorage.getItem(this.READ_LIST_KEY);
    return list ? JSON.parse(list) : [];
  }
}