import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuadminComponent } from '../menuadmin/menuadmin.component';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet,MenuadminComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

}
