import { Component, OnInit } from '@angular/core';
import { EmploiService } from '../../Services/emploi.service';
import { PvService } from '../../Services/pv.service';

@Component({
  selector: 'app-acceuiletudiant',
  standalone: true,
  imports: [],
  templateUrl: './acceuiletudiant.component.html',
  styleUrl: './acceuiletudiant.component.css'
})
export class AcceuiletudiantComponent implements OnInit{

  currentDepartment: string = '';
  currentMoyenne: string = '';
  displayedImages: string[] = [];
  displayedMoyennes: string[] = [];
  lastClicked: 'emploi' | 'moyenne' | null = null;
  lastDepartment: string | null = null;
  moyennes: any[] = [];
  emplois: any[] = [];

constructor(private emploiService: EmploiService,
    private pvService: PvService){}

ngOnInit(): void {
  this.loadEmplois();
  this.loadMoyennes();
}
  loadEmplois() {
    this.emploiService.getEmplois().subscribe({
      next: (data) => this.emplois = data,

      error: (err) => console.error('Erreur chargement emplois:', err)
    });
  }
  loadMoyennes() {
  this.pvService.getPvMoyennes().subscribe({
    next: (moyennes) => {
      this.moyennes = moyennes;
    },
    error: (err) => console.error('Erreur chargement PVs', err)
  });
}
}
