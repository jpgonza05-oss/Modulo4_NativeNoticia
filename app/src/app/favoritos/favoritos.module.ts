import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';

import { FavoritosComponent } from './favoritos.component';

const routes: Routes = [
  { path: 'default', component: FavoritosComponent },
];

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [FavoritosComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavoritosModule {}
