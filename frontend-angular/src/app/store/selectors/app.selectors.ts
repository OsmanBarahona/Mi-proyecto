import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from '../reducers/app.reducer';

export const selectAppState = createFeatureSelector<AppState>('app');

export const selectAllItems = createSelector(
  selectAppState,
  (state: AppState) => state.items
);

export const selectReadList = createSelector(
  selectAppState,
  (state: AppState) => state.readList
);

export const selectLoading = createSelector(
  selectAppState,
  (state: AppState) => state.loading
);

export const selectError = createSelector(
  selectAppState,
  (state: AppState) => state.error
);

export const selectFavorites = createSelector(
  selectAllItems,
  (items) => items.filter(item => item.isFavorite)
);