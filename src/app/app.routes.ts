import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio.component';
import { ContenidoComponent } from './pages/contenido.component';
import { VideoDetalleComponent } from './pages/video-detalle.component';
import { TransmisionesComponent } from './pages/transmisiones.component';
import { TransmisionDetalleComponent } from './pages/transmision-detalle.component';
import { BlogComponent } from './pages/blog.component';
import { BlogDetalleComponent } from './pages/blog-detalle.component';
import { EventosComponent } from './pages/eventos.component';
import { ComunidadComponent } from './pages/comunidad.component';
import { SesionComponent } from './pages/sesion.component';
import { SuscripcionComponent } from './pages/suscripcion.component';
import { CuentaComponent } from './pages/cuenta.component';
import { AdminComponent } from './pages/admin.component';
import { SessionService } from './shared/session.service';

const adminGuard:CanActivateFn=()=>{
  const session=inject(SessionService);
  const router=inject(Router);
  return session.isAdmin ? true : router.createUrlTree(['/sesion'],{queryParams:{mode:'login'}});
};

export const routes:Routes=[
  {path:'',component:InicioComponent},
  {path:'contenido',component:ContenidoComponent},
  {path:'video/:id',component:VideoDetalleComponent},
  {path:'transmisiones',component:TransmisionesComponent},
  {path:'transmision/:id',component:TransmisionDetalleComponent},
  {path:'blog',component:BlogComponent},
  {path:'blog/:id',component:BlogDetalleComponent},
  {path:'eventos',component:EventosComponent},
  {path:'comunidad',component:ComunidadComponent},
  {path:'sesion',component:SesionComponent},
  {path:'suscripcion',component:SuscripcionComponent},
  {path:'cuenta',component:CuentaComponent},
  {path:'admin',component:AdminComponent,canActivate:[adminGuard]},
  {path:'**',redirectTo:''}
];
