import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { UsuarioService } from '../core/usuario.service';
import { selectLeerAhora } from '../store/lectura.selectors';

@Component({
  standalone: false,
  selector: 'ns-inicio',
  templateUrl: './inicio.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InicioComponent {
  nombre$ = inject(UsuarioService).nombre$;
  // select del Store: la lista se actualiza sola al despachar "Leer ahora"
  leyendo$ = inject(Store).select(selectLeerAhora);
}
