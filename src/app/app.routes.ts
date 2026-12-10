import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Inicio | Classic Motor',
    loadComponent: () => import('./componentes/pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'catalogo',
    title: 'Catálogo de vehículos | Classic Motor',
    loadComponent: () => import('./componentes/pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'catalogo/:id',
    title: 'Ficha del vehículo | Classic Motor',
    loadComponent: () => import('./componentes/pages/catalogo/vehiculo-detalle').then((m) => m.VehiculoDetalle),
  },
  {
    path: 'itinerario',
    title: 'Itinerario y programa oficial | Classic Motor',
    loadComponent: () => import('./componentes/pages/itinerario/itinerario').then((m) => m.Itinerario),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción | Classic Motor',
    loadComponent: () => import('./componentes/pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo | Classic Motor',
    loadComponent: () => import('./componentes/pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
  },
  { path: '**', redirectTo: '' },
];
