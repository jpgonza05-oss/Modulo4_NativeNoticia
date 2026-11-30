import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, Subject, combineLatest, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';

import { FavoritosService } from '../core/favoritos.service';
import { Noticia } from '../core/noticia.model';
import { NoticiasService } from '../core/noticias.service';

interface Resultado {
  noticias: Noticia[];
  mensaje: string;
}

interface Fila {
  noticia: Noticia;
  esFavorito: boolean;
}

@Component({
  standalone: false,
  selector: 'ns-buscar',
  templateUrl: './buscar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscarComponent {
  private noticiasService = inject(NoticiasService);
  private favoritosService = inject(FavoritosService);
  private busquedas = new Subject<string>();

  texto = '';

  // switchMap cancela la solicitud anterior si se hace una nueva búsqueda
  private resultado$: Observable<Resultado> = this.busquedas.pipe(
    switchMap((termino) =>
      this.noticiasService.buscar(termino).pipe(
        map((noticias) => ({ noticias, mensaje: noticias.length ? '' : 'Sin resultados.' })),
        catchError(() =>
          of({ noticias: [], mensaje: 'No se pudo conectar. Revisa la API y la URL de Ngrok.' }),
        ),
        startWith({ noticias: [], mensaje: 'Buscando...' }),
      ),
    ),
    startWith({ noticias: [], mensaje: 'Escribe un texto y toca Buscar (vacío muestra todo).' }),
  );

  vista$ = combineLatest([this.resultado$, this.favoritosService.favoritos$]).pipe(
    map(([resultado, favoritos]) => ({
      mensaje: resultado.mensaje,
      filas: resultado.noticias.map<Fila>((noticia) => ({
        noticia,
        esFavorito: favoritos.some((f) => f.id === noticia.id),
      })),
    })),
  );

  buscar(): void {
    this.busquedas.next(this.texto);
  }

  alternarFavorito(noticia: Noticia): void {
    this.favoritosService.alternar(noticia);
  }
}
