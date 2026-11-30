import { Component, OnInit, inject } from '@angular/core';

import { PushService } from './core/push.service';

@Component({
  standalone: false,
  selector: 'ns-app',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private push = inject(PushService);

  ngOnInit(): void {
    // Se escuchan las notificaciones desde que abre la app
    this.push.iniciar();
  }
}
