import { Component } from '@angular/core';
import { EmploiService } from '../../Services/emploi.service';

@Component({
  selector: 'app-document-util',
  standalone: true,
  imports: [],
  templateUrl: './document-util.component.html',
  styleUrl: './document-util.component.css'
})
export class DocumentUtilComponent {
 emplois: any[] = [];
  constructor(private emploiService: EmploiService) {}
  ngOnInit(): void {
    this.loadEmplois();
  }
  loadEmplois(): void {
    this.emploiService.getRAPPORT().subscribe({
      next: (data) => {
        this.emplois = data;
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des RAPPORT', error);
      }
    });
  }
  downloadEmploi(id: number): void {
    window.open(`http://localhost:8082/api/documents/${id}/download`, '_blank');
  }
}
