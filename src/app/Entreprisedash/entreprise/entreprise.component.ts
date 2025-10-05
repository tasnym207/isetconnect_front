import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmploiService } from '../../Services/emploi.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-entreprise',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './entreprise.component.html',
  styleUrl: './entreprise.component.css'
})
export class EntrepriseComponent implements OnInit {
  cvs: any[] = [];
  constructor(private emploiService: EmploiService) {}
  ngOnInit(): void {
this.loadCv();
  }

loadCv() {
    this.emploiService.getCv().subscribe({
      next: (data) => {
        this.cvs = data;
        console.log('Données reçues:', data);
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }

}
