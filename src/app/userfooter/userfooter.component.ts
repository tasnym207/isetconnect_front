import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-userfooter',
  standalone: true,
  imports: [],
  templateUrl: './userfooter.component.html',
  styleUrl: './userfooter.component.css'
})
export class UserfooterComponent implements OnInit{
  currentYear!: number;

  ngOnInit(): void {
    this.currentYear = new Date().getFullYear();
  }
}
