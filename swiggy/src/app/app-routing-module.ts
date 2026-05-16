import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Food } from './food/food';
import { Veg } from './veg/veg';
import { NonVeg } from './non-veg/non-veg';
import { authGuard } from './auth-guard';


const routes: Routes = [

  {
    path: '',
    redirectTo: 'signup',
    pathMatch: 'full'
  },

  // 🔒 Protected routes
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
    path: 'food',
    component: Food,
    canActivate: [authGuard]
  },
  {
    path: 'veg',
    component: Veg,
    canActivate: [authGuard]
  },
  {
    path: 'non-veg',
    component: NonVeg,
    canActivate: [authGuard]
  },

  // 🔓 Public routes
  {
    path: 'login',
    component: Login
  },
  {
    path: 'signup',
    component: Signup
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
