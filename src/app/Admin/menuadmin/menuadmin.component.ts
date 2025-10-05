import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-menuadmin',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './menuadmin.component.html',
  styleUrl: './menuadmin.component.css'
})
export class MenuadminComponent {
  constructor(private authservice: AuthService) {}

  onDisconnect() {
    this.authservice.logout();
  }
}
