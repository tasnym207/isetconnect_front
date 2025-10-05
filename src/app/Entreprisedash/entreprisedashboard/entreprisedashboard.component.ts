import { Component } from '@angular/core';
import { MenuEntrepriseComponent } from '../menu-entreprise/menu-entreprise.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-entreprisedashboard',
  standalone: true,
  imports: [MenuEntrepriseComponent,RouterOutlet],
  templateUrl: './entreprisedashboard.component.html',
  styleUrl: './entreprisedashboard.component.css'
})
export class EntreprisedashboardComponent {

}
