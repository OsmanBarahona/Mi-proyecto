import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { ApiService } from '../../services/api.service';
import * as AppActions from '../actions/app.actions';

@Injectable()
export class AppEffects {
  loadItems$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppActions.loadItems),
      mergeMap(() =>
        this.apiService.searchItems({}).pipe(
          map(response => AppActions.loadItemsSuccess({ items: response.data })),
          catchError(error => of(AppActions.loadItemsFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}
}