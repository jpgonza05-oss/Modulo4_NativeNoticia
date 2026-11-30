import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular';

import { BuscarComponent } from './buscar.component';

const routes: Routes = [
  { path: 'default', component: BuscarComponent },
];

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [BuscarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class BuscarModule {}
