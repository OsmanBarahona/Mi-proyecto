import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { StorageService } from '../../services/storage.service';
import { Item } from '../../models/item.model';
import { addToReadList } from '../../store/actions/app.actions';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  favorites: Item[] = [];

  constructor(
    private storageService: StorageService,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favorites = this.storageService.getFavorites();
  }

  removeFavorite(itemId: number): void {
    this.storageService.removeFavorite(itemId);
    this.loadFavorites();
  }

  markAsRead(item: Item): void {
    this.store.dispatch(addToReadList({ item }));
    alert(`"${item.title}" marcado para leer`);
  }

  clearAllFavorites(): void {
    if (confirm('¿Estás seguro de eliminar todos los favoritos?')) {
      localStorage.removeItem('app_favorites');
      this.favorites = [];
    }
  }
}