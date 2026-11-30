import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { UsuarioService } from '../core/usuario.service';

@Component({
  standalone: false,
  selector: 'ns-ajustes',
  templateUrl: './ajustes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AjustesComponent {
  nombre$ = inject(UsuarioService).nombre$;
}
