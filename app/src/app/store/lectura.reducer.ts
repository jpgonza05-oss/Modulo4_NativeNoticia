import { createReducer, on } from '@ngrx/store';

import { alInicio } from '../core/listas';
import type { Noticia } from '../core/noticia.model';
import { leerAhora } from './lectura.actions';

export interface LecturaState {
  items: Noticia[];
}

export const estadoInicial: LecturaState = { items: [] };

export const lecturaReducer = createReducer(
  estadoInicial,
  on(leerAhora, (estado, { noticia }): LecturaState => ({
    ...estado,
    items: alInicio(estado.items, noticia),
  })),
);
