import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Offre } from '../../Services/offre';
import { OffreService } from '../../Services/offre.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-offre-et-opportunites',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './offre-et-opportunites.component.html',
  styleUrl: './offre-et-opportunites.component.css'
})
export class OffreEtOpportunitesComponent implements OnInit {
  offres: Offre[] = [];
  filteredOffres: any[] = [];
  searchZone: string = '';
  searchDuree: string = '';
  searchSpecialite: string = '';
  constructor(
    private offreService: OffreService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadOffres();
  }

  loadOffres(): void {
    this.offreService.getOffresActive().subscribe({
      next: (data) => {
        this.offres = data;
        console.log('Données reçues:', data);
        console.log('Première offre:', JSON.stringify(data[0]));
        console.log('Entreprise dans la première offre:', data[0]?.entreprise);
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }
 searchOffres(): void {
    const filteredOffres = this.offres.filter(offre => {
      const matchesZone = !this.searchZone ||
                        offre.zone?.toLowerCase().includes(this.searchZone.toLowerCase());
      const matchesDuree = !this.searchDuree ||
                          offre.duree?.toLowerCase().includes(this.searchDuree.toLowerCase());
      const matchesSpecialite = !this.searchSpecialite ||
                          offre.type?.toLowerCase().includes(this.searchSpecialite.toLowerCase());

      return matchesZone && matchesDuree && matchesSpecialite;
    });

    // Envoie les résultats au service partagé
    this.offreService.setSearchResults(filteredOffres);

    // Navigue vers le composant de résultats
    this.router.navigate(['/etudiant-dashboard/search-offre']);
  }
  postuler(offre: Offre): void {
    this.offreService.setCurrentOffre(offre);
    this.router.navigate(['/etudiant-dashboard/formulaire']);
  }
}
