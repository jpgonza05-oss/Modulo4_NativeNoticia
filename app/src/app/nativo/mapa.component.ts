import { Component } from '@angular/core';
import { MapReadyEvent } from '@nativescript/google-maps';

import { MARCADOR } from '../core/config';

@Component({
  standalone: false,
  selector: 'ns-mapa',
  templateUrl: './mapa.component.html',
})
export class MapaComponent {
  readonly marcador = MARCADOR;

  alCargarMapa(evento: MapReadyEvent): void {
    evento.map.addMarker({
      position: { lat: MARCADOR.lat, lng: MARCADOR.lng },
      title: MARCADOR.titulo,
      snippet: MARCADOR.detalle,
    });
  }
}
