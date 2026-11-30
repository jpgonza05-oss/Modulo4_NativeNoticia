import { createFeatureSelector, createSelector } from '@ngrx/store';

import type { LecturaState } from './lectura.reducer';

export const selectLectura = createFeatureSelector<LecturaState>('lectura');
export const selectLeerAhora = createSelector(selectLectura, (estado) => estado.items);
