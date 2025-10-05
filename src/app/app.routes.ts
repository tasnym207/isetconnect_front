import { Routes } from '@angular/router';
import { DashboardComponent } from './Admin/dashboard/dashboard.component';
import { GestionetudiantComponent } from './Admin/gestionetudiant/gestionetudiant.component';
import { InfosetudiantComponent } from './Admin/infosetudiant/infosetudiant.component';
import { OffresentrepriseComponent } from './Admin/offresentreprise/offresentreprise.component';
import { DemandesdesstagesComponent } from './Admin/demandesdesstages/demandesdesstages.component';
import { LoginComponent } from './Login/login/login.component';
import { SigninComponent } from './Login/signin/signin.component';
import { CompteComponent } from './compte/compte.component';
import { HomeadminComponent } from './Admin/homeadmin/homeadmin.component';
import { EspaceStageComponent } from './Etudiant/espace-stage/espace-stage.component';
import { OffreEtOpportunitesComponent } from './Etudiant/offre-et-opportunites/offre-et-opportunites.component';
import { DocumentUtilComponent } from './Etudiant/document-util/document-util.component';
import { AcceuiletudiantComponent } from './Etudiant/acceuiletudiant/acceuiletudiant.component';
import { FormulaireComponent } from './Etudiant/formulaire/formulaire.component';
import { EntrepriseComponent } from './Entreprisedash/entreprise/entreprise.component';
import { AdminComponent } from './Admin/admin.component';
import { MenuEntrepriseComponent } from './Entreprisedash/menu-entreprise/menu-entreprise.component';
import { DeposerDocumentComponent } from './Admin/deposer-document/deposer-document.component';
import { EtudiantdashboardComponent } from './Etudiant/etudiantdashboard/etudiantdashboard.component';
import { EntreprisedashboardComponent } from './Entreprisedash/entreprisedashboard/entreprisedashboard.component';
import { DeposeroffreComponent } from './Entreprisedash/deposeroffre/deposeroffre.component';
import { SearchoffreComponent } from './Etudiant/searchoffre/searchoffre.component';
import { adminGuard } from './guards/admin.guard';
import { etudiantGuard } from './guards/etudiant.guard';
import { entrepriseGuard } from './guards/entreprise.guard';

export const routes: Routes = [
  {path:'',redirectTo:'login',pathMatch:'full'},
  {path:'login',component:LoginComponent},
  {path:'signin',component:SigninComponent},
  {path:'admin-dashboard',component:DashboardComponent,canActivate:[adminGuard],
    children:[
      {path:'',redirectTo:'home',pathMatch:'full'},
      {path:'home',component:HomeadminComponent},
      {path:'gestionetudiant',component:GestionetudiantComponent},
      {path:'infosetudiant',component:InfosetudiantComponent},
      {path:'demandes',component:DemandesdesstagesComponent},
      {path:'offres',component:OffresentrepriseComponent},
       {path:'compte',component:CompteComponent},
       {path:'deposer-document',component:DeposerDocumentComponent},

    ]
  },
{path:'etudiant-dashboard',component:EtudiantdashboardComponent,canActivate:[etudiantGuard],
  children:[
    {path:'',redirectTo:'Accueil',pathMatch:'full'},
 {path:'EspaceStage',title:'EspaceStage',component:EspaceStageComponent},
    {path:'OffreEtOpportunites',title:'OffreEtOpportunites',component:OffreEtOpportunitesComponent},
    {path:'DocumentUtil',title:'DocumentUtil',component:DocumentUtilComponent},
    {path:'Accueil',title:'Accueil',component:AcceuiletudiantComponent},
     {path:'formulaire',title:'Formulaire',component:FormulaireComponent},
     {path:'search-offre',component:SearchoffreComponent},
      {path:'compte',component:CompteComponent}

  ]
},
{path:'entreprise-dashboard',component:EntreprisedashboardComponent,canActivate:[entrepriseGuard],
  children:[
    {path:'',redirectTo:'deposeroffre',pathMatch:'full'},
 {path:'entreprise',title:'Entreprise',component:EntrepriseComponent},
 {path:'deposeroffre',component:DeposeroffreComponent},
  {path:'compte',component:CompteComponent}
  ]
},

 {path:'compte',component:CompteComponent},
 {path:'formulaire',title:'Formulaire',component:FormulaireComponent},
    {path:'admin',title:'admin',component:AdminComponent},
    {path:'MenuEntreprise',title:'MenuEntreprise',component:MenuEntrepriseComponent},
    {path:'DeposerDocument',title:'DeposerDocument',component:DeposerDocumentComponent},
];
