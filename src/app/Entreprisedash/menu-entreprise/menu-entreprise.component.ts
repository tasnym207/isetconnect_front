import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-menu-entreprise',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './menu-entreprise.component.html',
  styleUrl: './menu-entreprise.component.css'
})
export class MenuEntrepriseComponent {
  constructor(private authservice: AuthService) {}

  onDisconnect() {
    this.authservice.logout();
  }
}
