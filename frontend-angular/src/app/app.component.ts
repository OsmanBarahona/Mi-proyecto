import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadItems } from './store/actions/app.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Aplicación Completa con Redux';

  constructor(private store: Store) {}

  ngOnInit(): void {
    // Cargar items iniciales si es necesario
    this.store.dispatch(loadItems());
  }
}