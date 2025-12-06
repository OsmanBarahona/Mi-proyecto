import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Item } from '../../models/item.model';
import { removeFromReadList, clearReadList } from '../../store/actions/app.actions';
import { selectReadList } from '../../store/selectors/app.selectors';

@Component({
  selector: 'app-reading-list',
  templateUrl: './reading-list.component.html',
  styleUrls: ['./reading-list.component.css']
})
export class ReadingListComponent implements OnInit {
  readList$: Observable<Item[]>;

  constructor(private store: Store) {
    this.readList$ = this.store.select(selectReadList);
  }

  ngOnInit(): void {}

  removeFromList(itemId: number): void {
    this.store.dispatch(removeFromReadList({ itemId }));
  }

  clearAll(): void {
    if (confirm('¿Eliminar todos los elementos de la lista de lectura?')) {
      this.store.dispatch(clearReadList());
    }
  }

  markAsFinished(item: Item): void {
    alert(`¡"${item.title}" marcado como terminado!`);
    this.removeFromList(item.id);
  }
}