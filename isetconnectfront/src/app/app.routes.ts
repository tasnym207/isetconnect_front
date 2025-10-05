import { Routes } from '@angular/router';
import { DashboardComponent } from './Admin/dashboard/dashboard.component';
import { GestionetudiantComponent } from './Admin/gestionetudiant/gestionetudiant.component';
import { InfosetudiantComponent } from './Admin/infosetudiant/infosetudiant.component';
import { OffresentrepriseComponent } from './Admin/offresentreprise/offresentreprise.component';
import { DemandesdesstagesComponent } from './Admin/demandesdesstages/demandesdesstages.component';
import { LoginComponent } from './Login/login/login.component';
import { SigninComponent } from './Login/signin/signin.component';
import { CompteComponent } from './Admin/compte/compte.component';

export const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'signin',component:SigninComponent},
  {path:'admin-dashboard',component:DashboardComponent,
    children:[
      {path:'gestionetudiant',component:GestionetudiantComponent},
      {path:'infosetudiant',component:InfosetudiantComponent},
      {path:'demandes',component:DemandesdesstagesComponent},
      {path:'offres',component:OffresentrepriseComponent},
      {path:'compte',component:CompteComponent}
    ]
  },
];
