import { Component, OnInit } from '@angular/core';
import { OffreService } from '../../Services/offre.service';

@Component({
  selector: 'app-offresentreprise',
  standalone: true,
  imports: [],
  templateUrl: './offresentreprise.component.html',
  styleUrl: './offresentreprise.component.css'
})
export class OffresentrepriseComponent implements OnInit {
  offres:any[] = []

constructor(private offreservice:OffreService) {}
ngOnInit(): void {
  this.getOffres();
}

getOffres() {
  this.offreservice.getOffres().subscribe({
    next: (data) => {
      this.offres = data;
      console.log('Offres:', this.offres);
    },
    error: (err) => console.error('Erreur API:', err)
  });

  // partagerOffre(id: number) {
  //   const offre = this.offres.find(o => o.id === id);
  //   if (offre) {
  //     // Ici vous pourriez implémenter le partage par email, réseaux sociaux, etc.
  //     console.log(`Partage de l'offre: ${offre.titre}`);
  //     alert(`L'offre "${offre.titre}" a été partagée !`);

  //     // Exemple de partage par Web Share API (si supporté par le navigateur)
  //     if (navigator.share) {
  //       navigator.share({
  //         title: offre.titre,
  //         text: offre.description,
  //         url: window.location.href
  //       }).catch(err => console.error('Erreur de partage:', err));
  //     }
  //   }
  // }
}
}
