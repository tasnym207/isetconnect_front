import { Component, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { OffreService } from '../../Services/offre.service';
import Swal from 'sweetalert2';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RoundPipe } from '../../pipe/round.pipe';
@Component({
  selector: 'app-offresentreprise',
  standalone: true,
  imports: [ NgbModule,RoundPipe],
  templateUrl: './offresentreprise.component.html',
  styleUrl: './offresentreprise.component.css'
})
export class OffresentrepriseComponent implements OnInit {
  offres:any[] = []
    paginatedEtudiants: any[] = [];
   // Propriétés pour la pagination
  page = 1; // Page actuelle
  pageSize = 5; // Nombre d'éléments par page
  totalItems = 0; // Nombre total d'éléments
constructor(private offreservice:OffreService) {}
ngOnInit(): void {
  this.getOffres();
}

getOffres() {
  this.offreservice.getOffres().subscribe({
    next: (data) => {
      this.offres = data;
       this.totalItems = this.offres.length;
        this.updatePaginatedUtilisateurs();
      console.log('Offres:', this.offres);
    },
    error: (err) => console.error('Erreur API:', err)
  });
}
async activerOffre(id: number): Promise<void> {
  // Confirmation avant activation
  const confirmation = await Swal.fire({
    title: 'Confirmer l\'activation',
    text: 'Voulez-vous vraiment activer cette offre ?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Oui, activer',
    cancelButtonText: 'Annuler'
  });

  if (!confirmation.isConfirmed) {
    return;
  }

  try {
    // Affichage du loader pendant l'activation
    Swal.fire({
      title: 'Activation en cours',
      html: 'Veuillez patienter...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const response = await firstValueFrom(this.offreservice.activerOffre(id));


    // Message de succès
    await Swal.fire({
      icon: 'success',
      title: 'Offre activée !',
      text: 'L\'offre a été activée avec succès',
      confirmButtonColor: '#3085d6'
    });

    // Actualisation de la liste
    this.getOffres();

  } catch (error) {
    console.error('Erreur:', error);

    // Message d'erreur
    await Swal.fire({
      icon: 'error',
      title: 'Déja activée',
      text: 'offre déja activer',
      confirmButtonColor: '#3085d6',
      footer: this.getErrorMessage(error)
    });
  }
}

private getErrorMessage(error: any): string {
  if (error?.error?.message) {
    return error.error.message;
  }
  return 'Erreur technique - veuillez réessayer plus tard';
}
 updatePaginatedUtilisateurs() {
    const startIndex = (this.page - 1) * this.pageSize;
    this.paginatedEtudiants = this.offres.slice(startIndex, startIndex + this.pageSize);
  }

  // Changer de page
  changePage(newPage: number) {
    this.page = newPage;
    this.updatePaginatedUtilisateurs();
  }

}
