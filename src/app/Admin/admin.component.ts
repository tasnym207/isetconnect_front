import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EmploiService } from '../Services/emploi.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  emplois: any[] = [];
   constructor(private emploiService: EmploiService) {}
   ngOnInit(): void {
     this.loadEmplois();
   }
   loadEmplois(): void {
     this.emploiService.getLETTREAFFECTATION().subscribe({
       next: (data) => {
         this.emplois = data;
       },
       error: (error) => {
         console.error('Erreur lors de la récupération des CV', error);
       }
     });
   }
   downloadEmploi(id: number): void {
     window.open(`http://localhost:8082/api/documents/${id}/download`, '_blank');
   }


}
