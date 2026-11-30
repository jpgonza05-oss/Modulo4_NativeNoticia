import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';

const CLAVE = 'nombreUsuario';

/** Lee y guarda el nombre de usuario con ApplicationSettings (persistente). */
@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private nombre = new BehaviorSubject<string>(ApplicationSettings.getString(CLAVE, 'Invitado'));
  readonly nombre$ = this.nombre.asObservable();

  get nombreActual(): string {
    return this.nombre.value;
  }

  guardar(nuevoNombre: string): void {
    const limpio = nuevoNombre.trim();
    if (!limpio) return;
    ApplicationSettings.setString(CLAVE, limpio);
    this.nombre.next(limpio);
  }
}
