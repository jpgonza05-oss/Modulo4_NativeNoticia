import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';

import { InicioComponent } from './inicio.component';

const routes: Routes = [
  { path: 'default', component: InicioComponent },
];

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [InicioComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class InicioModule {}
