import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { StorageService } from '../../services/storage.service';
import { Item } from '../../models/item.model';
import { addToReadList, toggleFavorite } from '../../store/actions/app.actions';
import { selectAllItems } from '../../store/selectors/app.selectors';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  searchText = '';
  category = '';
  author = '';
  items$: Observable<Item[]>;
  results: Item[] = [];
  showResults = false;

  constructor(
    private apiService: ApiService,
    private storageService: StorageService,
    private store: Store
  ) {
    this.items$ = this.store.select(selectAllItems);
  }

  ngOnInit(): void {
    this.items$.subscribe(items => {
      if (items.length > 0) {
        this.results = items;
      }
    });
  }

  search(): void {
    if (!this.searchText && !this.category && !this.author) {
      alert('Por favor, ingresa al menos un criterio de búsqueda');
      return;
    }

    const filters: any = {};
    if (this.searchText) filters.search = this.searchText;
    if (this.category) filters.category = this.category;
    if (this.author) filters.author = this.author;

    this.apiService.searchItems(filters).subscribe({
      next: (response) => {
        this.results = response.data.map(item => ({
          ...item,
          isFavorite: this.storageService.isFavorite(item.id)
        }));
        this.showResults = true;
        console.log('Resultados encontrados:', response.count);
      },
      error: (error) => {
        console.error('Error en búsqueda:', error);
        alert('Error al buscar. Verifica que el servidor esté ejecutándose.');
      }
    });
  }

  clearSearch(): void {
    this.searchText = '';
    this.category = '';
    this.author = '';
    this.results = [];
    this.showResults = false;
  }

  toggleFavorite(item: Item): void {
    if (item.isFavorite) {
      this.storageService.removeFavorite(item.id);
    } else {
      this.storageService.saveFavorite(item);
    }
    
    item.isFavorite = !item.isFavorite;
    this.store.dispatch(toggleFavorite({ item }));
  }

  markAsRead(item: Item): void {
    this.store.dispatch(addToReadList({ item }));
    alert(`"${item.title}" añadido a la lista de lectura`);
  }
}