import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'saludo',
    pathMatch: 'full'
  },
  {
    path: 'saludo',
    loadComponent: () =>
      import('./pages/saludo/saludo.page').then(m => m.SaludoPage)
  },
  {
    path: 'inicio',
    children: [
      {
        path: '',
        redirectTo: 'cursos',
        pathMatch: 'full'
      },
      {
        path: 'cursos',
        loadComponent: () =>
          import('./pages/cursos/cursos.page').then(m => m.CursosPage)
      },
      {
        path: 'inscripcion',
        loadComponent: () =>
          import('./pages/inscripcion/inscripcion.page').then(m => m.InscripcionPage)
      }
    ]
  },
  {
    path: 'gestion',
    children: [
      {
        path: '',
        redirectTo: 'sesion',
        pathMatch: 'full'
      },
      {
        path: 'sesion',
        loadComponent: () =>
          import('./pages/sesion/sesion.page').then(m => m.SesionPage)
      },
      {
        path: 'usuarios',
        loadComponent: () =>
          import('./pages/usuarios/usuarios.page').then(m => m.UsuariosPage)
      },
      {
        path: 'actualizar-usuarios/:id',
        loadComponent: () =>
          import('./pages/actualizar-usuarios/actualizar-usuarios.page')
            .then(m => m.ActualizarUsuariosPage)
      },
      {
        path: 'agregar-cursos',
        loadComponent: () =>
          import('./pages/agregar-cursos/agregar-cursos.page')
            .then(m => m.AgregarCursosPage)
      },
      {
        path: 'buscar-cursos',
        loadComponent: () =>
          import('./pages/buscar-cursos/buscar-cursos.page')
            .then(m => m.BuscarCursosPage)
      },
      {
        path: 'actualizar-cursos/:id',
        loadComponent: () =>
          import('./pages/actualizar-cursos/actualizar-cursos.page')
            .then(m => m.ActualizarCursosPage)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'saludo'
  }
];