import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular';
import { GoogleMapsModule } from '@nativescript/google-maps/angular';

import { CamaraComponent } from './camara.component';
import { CompartirComponent } from './compartir.component';
import { MapaComponent } from './mapa.component';
import { NativoComponent } from './nativo.component';
import { TokenComponent } from './token.component';

const routes: Routes = [
  { path: 'default', component: NativoComponent },
  { path: 'token', component: TokenComponent },
  { path: 'compartir', component: CompartirComponent },
  { path: 'camara', component: CamaraComponent },
  { path: 'mapa', component: MapaComponent },
];

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    NativeScriptRouterModule.forChild(routes),
    GoogleMapsModule,
  ],
  declarations: [NativoComponent, TokenComponent, CompartirComponent, CamaraComponent, MapaComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NativoModule {}
