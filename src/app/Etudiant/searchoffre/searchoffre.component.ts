import { Component, OnInit } from '@angular/core';
import { OffreService } from '../../Services/offre.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Offre } from '../../Services/offre';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-searchoffre',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,ReactiveFormsModule],
  templateUrl: './searchoffre.component.html',
  styleUrl: './searchoffre.component.css'
})
export class SearchoffreComponent implements OnInit {
searchResults: Offre[] = [];

  constructor(
    private searchOffreService: OffreService,
    private offreService: OffreService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.searchResults = this.searchOffreService.getSearchResults();
    if (this.searchResults.length === 0) {
      // Redirige si aucun résultat (peut-être arrivé directement sur cette page)
      this.router.navigate(['/offres']);
    }
  }

  postuler(offre: Offre): void {
    this.offreService.setCurrentOffre(offre);
    this.router.navigate(['/etudiant-dashboard/formulaire']);
  }
}
