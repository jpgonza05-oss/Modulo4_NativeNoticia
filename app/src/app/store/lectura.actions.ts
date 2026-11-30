import { createAction, props } from '@ngrx/store';

import type { Noticia } from '../core/noticia.model';

export const leerAhora = createAction('[Favoritos] Leer ahora', props<{ noticia: Noticia }>());
