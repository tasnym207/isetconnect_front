import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-menu-etudiant',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './menu-etudiant.component.html',
  styleUrl: './menu-etudiant.component.css'
})
export class MenuEtudiantComponent {
  constructor(private authservice: AuthService) {}

  onDisconnect() {
    this.authservice.logout();
  }
}
