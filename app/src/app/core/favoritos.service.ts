import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';

import { alternar } from './listas';
import { Noticia } from './noticia.model';

const CLAVE = 'favoritos';

/** Favoritos almacenados localmente como JSON en ApplicationSettings. */
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private favoritos = new BehaviorSubject<Noticia[]>(this.leer());
  readonly favoritos$ = this.favoritos.asObservable();

  alternar(noticia: Noticia): void {
    const lista = alternar(this.favoritos.value, noticia);
    ApplicationSettings.setString(CLAVE, JSON.stringify(lista));
    this.favoritos.next(lista);
  }

  private leer(): Noticia[] {
    try {
      const datos = JSON.parse(ApplicationSettings.getString(CLAVE, '[]'));
      return Array.isArray(datos) ? datos : [];
    } catch {
      return [];
    }
  }
}
