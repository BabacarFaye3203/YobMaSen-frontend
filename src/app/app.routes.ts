import { Routes } from '@angular/router';
import {Accueil} from './website/accueil/accueil';
import {About} from './website/about/about';
import { Contact } from './website/contact/contact';
import { Faq } from './website/faq/faq';
import { AnnonceComponent } from './annonces/annonce-component/annonce-component';
import { AnnonceDetails } from './annonces/annonce-details/annonce-details';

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
    title: 'YobMaSen | faq',
    path: 'faq',
    component: Faq
  },
  {
    title: 'YobMaSen | Annonces',
    path: 'annonces',
    component: AnnonceComponent
  },
  {
    title: 'YobMaSen | Annonces',
    path: 'annonces/:uid',
    component: AnnonceDetails
  }

];
