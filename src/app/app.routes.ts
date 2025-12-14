import { Routes } from '@angular/router';
import {Accueil} from './website/accueil/accueil';
import {About} from './website/about/about';
import { Contact } from './website/contact/contact';
import { Login } from './login/login';
import { Faq } from './website/faq/faq';

import { Dashbord } from './dashbord/dashbord';
import { DemandeDemo } from './demande-demo/demande-demo';
import { ForgotPassword } from './forgot-password/forgot-password';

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
    title: 'Planium | dashbord',
    path: 'dashbord',
    component: Dashbord
  },
  {
    title: 'Planium | fotgot-password',
    path: 'forgot-password',
    component: ForgotPassword
  }
];
