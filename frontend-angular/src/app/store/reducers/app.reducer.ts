import { createReducer, on } from '@ngrx/store';
import { Item } from '../../models/item.model';
import * as AppActions from '../actions/app.actions';

export interface AppState {
  items: Item[];
  readList: Item[];
  loading: boolean;
  error: string | null;
}

export const initialState: AppState = {
  items: [],
  readList: [],
  loading: false,
  error: null
};

export const appReducer = createReducer(
  initialState,
  
  on(AppActions.loadItems, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(AppActions.loadItemsSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false
  })),
  
  on(AppActions.loadItemsFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  })),
  
  on(AppActions.addToReadList, (state, { item }) => {
    const exists = state.readList.some(readItem => readItem.id === item.id);
    if (exists) return state;
    
    return {
      ...state,
      readList: [...state.readList, { ...item, read: true }]
    };
  }),
  
  on(AppActions.removeFromReadList, (state, { itemId }) => ({
    ...state,
    readList: state.readList.filter(item => item.id !== itemId)
  })),
  
  on(AppActions.clearReadList, (state) => ({
    ...state,
    readList: []
  })),
  
  on(AppActions.toggleFavorite, (state, { item }) => ({
    ...state,
    items: state.items.map(i => 
      i.id === item.id ? { ...i, isFavorite: !i.isFavorite } : i
    )
  }))
);