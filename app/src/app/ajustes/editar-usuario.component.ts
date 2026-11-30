import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';

import { UsuarioService } from '../core/usuario.service';

@Component({
  standalone: false,
  selector: 'ns-editar-usuario',
  templateUrl: './editar-usuario.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditarUsuarioComponent {
  private usuarioService = inject(UsuarioService);
  private router = inject(RouterExtensions);

  nombre = this.usuarioService.nombreActual;

  guardar(): void {
    if (!this.nombre.trim()) return;
    this.usuarioService.guardar(this.nombre);
    this.router.back();
  }
}
