import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { EspeciesComponent } from './pages/especies/especies.component';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { DetalleEspecieComponent } from './pages/detalle-especie/detalle-especie.component';
import { DetalleComponent } from './pages/detalle/detalle.component';

export const routes: Routes = [
  // 🏠 HOME (ruta principal)
  { path: '', component: HomeComponent },

  { path: 'especies', component: EspeciesComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'contacto', component: ContactoComponent },

  // detalle especie
  { path: 'especie/:nombre', component: DetalleEspecieComponent },

  // detalle producto catálogo
  { path: 'detalle/:id', component: DetalleComponent },

  // seguridad
  { path: '**', redirectTo: '' }
];