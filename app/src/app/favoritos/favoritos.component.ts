import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { FavoritosService } from '../core/favoritos.service';
import { Noticia } from '../core/noticia.model';
import { leerAhora } from '../store/lectura.actions';

@Component({
  standalone: false,
  selector: 'ns-favoritos',
  templateUrl: './favoritos.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoritosComponent {
  private favoritosService = inject(FavoritosService);
  private store = inject(Store);

  favoritos$ = this.favoritosService.favoritos$;

  leerAhora(noticia: Noticia): void {
    this.store.dispatch(leerAhora({ noticia }));
  }

  quitar(noticia: Noticia): void {
    this.favoritosService.alternar(noticia);
  }
}
