import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule, NSEmptyOutletComponent } from '@nativescript/angular';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/(inicioTab:inicio/default//buscarTab:buscar/default//favoritosTab:favoritos/default//ajustesTab:ajustes/default//nativoTab:nativo/default)',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('./inicio/inicio.module').then((m) => m.InicioModule),
    outlet: 'inicioTab',
  },
  {
    path: 'buscar',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('./buscar/buscar.module').then((m) => m.BuscarModule),
    outlet: 'buscarTab',
  },
  {
    path: 'favoritos',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('./favoritos/favoritos.module').then((m) => m.FavoritosModule),
    outlet: 'favoritosTab',
  },
  {
    path: 'ajustes',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('./ajustes/ajustes.module').then((m) => m.AjustesModule),
    outlet: 'ajustesTab',
  },
  {
    path: 'nativo',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('./nativo/nativo.module').then((m) => m.NativoModule),
    outlet: 'nativoTab',
  },
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
