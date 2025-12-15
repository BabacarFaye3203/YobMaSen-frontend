import { Routes } from '@angular/router';
import {Accueil} from './website/accueil/accueil';
import {About} from './website/about/about';
import { Contact } from './website/contact/contact';
import { Login } from './auth/login/login';
import { Faq } from './website/faq/faq';

import { Dashboard } from './dashbord/dashboard';
import { DemandeDemo } from './auth/demande-demo/demande-demo';
import { ForgotPassword } from './auth/forgot-password/forgot-password';
import { AuthGuard } from './core/auth-gard-guard';

export const routes: Routes = [
   {
    title: 'Planium | Accueil',
    path: '',
    component: Accueil
  },
  {
    title: 'Planium | Accueil',
    path: 'accueil',
    component: Accueil
  },
  {
    title:'Planium | About',
    path:'about',
    component: About
  },
  {
    title:'Planium | Contact',
    path:'contact',
    component: Contact
  },
   {
    title: 'Planium | login',
    path: 'login',
    component: Login
  },
   {
    title: 'Planium | faq',
    path: 'faq',
    component: Faq
  },
   {
    title: 'Planium | register',
    path: 'register',
    component: DemandeDemo
  },
 
  {
    title: 'Planium | fotgot-password',
    path: 'forgot-password',
    component: ForgotPassword
  },
  
  {
    title: 'Planium | dashboard',
    path: 'dashboard',
    component: Dashboard,
    canActivate: [AuthGuard] // Ajoutez vos guards ici si nécessaire
  }
];
