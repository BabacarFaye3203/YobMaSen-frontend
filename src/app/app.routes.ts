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
    title: 'YobMaSen | Accueil',
    path: '',
    component: Accueil
  },
  {
    title: 'YobMaSen | Accueil',
    path: 'accueil',
    component: Accueil
  },
  {
    title:'YobMaSen | About',
    path:'about',
    component: About
  },
  {
    title:'YobMaSen | Contact',
    path:'contact',
    component: Contact
  },
   {
    title: 'YobMaSen | login',
    path: 'login',
    component: Login
  },
   {
    title: 'YobMaSen | faq',
    path: 'faq',
    component: Faq
  },
   {
    title: 'YobMaSen | register',
    path: 'register',
    component: DemandeDemo
  },
 
  {
    title: 'YobMaSen | fotgot-password',
    path: 'forgot-password',
    component: ForgotPassword
  },
  
  {
    title: 'YobMaSen | dashboard',
    path: 'dashboard',
    component: Dashboard,
    canActivate: [AuthGuard] // Ajoutez vos guards ici si nécessaire
  }
];
