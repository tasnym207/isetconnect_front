import { Component } from '@angular/core';
import { MenuEtudiantComponent } from '../menu-etudiant/menu-etudiant.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-etudiantdashboard',
  standalone: true,
  imports: [MenuEtudiantComponent,RouterOutlet],
  templateUrl: './etudiantdashboard.component.html',
  styleUrl: './etudiantdashboard.component.css'
})
export class EtudiantdashboardComponent {

}
