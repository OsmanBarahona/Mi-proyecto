import { createAction, props } from '@ngrx/store';
import { Item } from '../../models/item.model';

export const loadItems = createAction('[App] Load Items');
export const loadItemsSuccess = createAction(
  '[App] Load Items Success',
  props<{ items: Item[] }>()
);
export const loadItemsFailure = createAction(
  '[App] Load Items Failure',
  props<{ error: string }>()
);

export const addToReadList = createAction(
  '[Favorites] Add to Read List',
  props<{ item: Item }>()
);

export const removeFromReadList = createAction(
  '[Favorites] Remove from Read List',
  props<{ itemId: number }>()
);

export const clearReadList = createAction('[App] Clear Read List');

export const toggleFavorite = createAction(
  '[Items] Toggle Favorite',
  props<{ item: Item }>()
);