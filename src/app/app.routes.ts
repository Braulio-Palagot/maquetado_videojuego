import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'map',
    loadComponent: () => import('./pages/main-map/main-map.component').then(m => m.MainMapComponent)
  },
  {
    path: 'level/:levelId',
    loadComponent: () => import('./pages/level/level.component').then(m => m.LevelComponent)
  },
  {
    path: '**',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
