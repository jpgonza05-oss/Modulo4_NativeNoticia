import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular';

import { AjustesComponent } from './ajustes.component';
import { EditarUsuarioComponent } from './editar-usuario.component';

const routes: Routes = [
  { path: 'default', component: AjustesComponent },
  { path: 'usuario', component: EditarUsuarioComponent },
];

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [AjustesComponent, EditarUsuarioComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AjustesModule {}
