import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { shareText } from '@nativescript/social-share';

import { PushService } from '../core/push.service';

@Component({
  standalone: false,
  selector: 'ns-token',
  templateUrl: './token.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenComponent {
  push = inject(PushService);

  // Útil para copiar el token y pegarlo en la consola de Firebase
  enviarToken(): void {
    shareText(this.push.token(), 'Token FCM');
  }

  reintentar(): void {
    this.push.iniciar();
  }
}
