import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuEntrepriseComponent } from './Entreprisedash/menu-entreprise/menu-entreprise.component';
import { MenuEtudiantComponent } from './Etudiant/menu-etudiant/menu-etudiant.component';
import { UserfooterComponent } from './userfooter/userfooter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,MenuEntrepriseComponent,MenuEtudiantComponent,UserfooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'isetconnect_frontend';
}
