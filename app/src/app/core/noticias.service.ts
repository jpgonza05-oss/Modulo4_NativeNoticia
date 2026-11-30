import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';

import { NGROK_URL } from './config';
import { Noticia } from './noticia.model';

/** Única clase responsable de las solicitudes HTTP a la API Express. */
@Injectable({ providedIn: 'root' })
export class NoticiasService {
  private http = inject(HttpClient);

  buscar(termino: string): Observable<Noticia[]> {
    return this.http
      .get<Noticia[]>(`${NGROK_URL}/api/noticias`, {
        // HttpParams codifica el texto en el querystring: ?q=...
        params: new HttpParams().set('q', termino.trim()),
        // Evita la página de aviso del plan gratuito de Ngrok
        headers: new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' }),
      })
      .pipe(timeout(10000));
  }
}
