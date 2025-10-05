import { Component, ViewChild, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { AdminService } from '../../Services/admin.service';
import Swal from 'sweetalert2';
import { AjoutetudiantComponent } from '../ajoutetudiant/ajoutetudiant.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RoundPipe } from '../../pipe/round.pipe';
import { ModifieretudiantComponent } from '../modifieretudiant/modifieretudiant.component';
@Component({
  selector: 'app-gestionetudiant',
  standalone: true,
  imports: [NgbModule,RoundPipe],
  templateUrl: './gestionetudiant.component.html',
  styleUrl: './gestionetudiant.component.css'
})
export class GestionetudiantComponent {
  @ViewChild('utilisateurForm') utilisateurForm!: NgForm;
  Etudiants: any[] = [];
  paginatedEtudiants: any[] = [];
  successMessage: string | null = null;
  errorMessage: string | null = null;
  isLoading: boolean = false;
  selectedUtilisateur: any = null;
  searchQuery: string | null = '';
  // Propriétés pour la pagination
  page = 1; // Page actuelle
  pageSize = 5; // Nombre d'éléments par page
  totalItems = 0; // Nombre total d'éléments

  constructor( private readonly modalService: NgbModal,private readonly router:Router, private readonly adminService:AdminService) { }

  ngOnInit(): void {
    this.loadEtudiants();
  }

  loadEtudiants() {
    this.adminService.getEtudiants().subscribe({
      next: (data: any) => {
        console.log('Structure des données:', JSON.stringify(data));
        this.Etudiants = data;
        this.totalItems = this.Etudiants.length;
        this.updatePaginatedUtilisateurs();
      },
      error: (err) => {
        console.error('Erreur API:', err);
        this.errorMessage = 'Erreur lors du chargement des étudiants.';
      }
    });
  }

  updatePaginatedUtilisateurs() {
    const startIndex = (this.page - 1) * this.pageSize;
    this.paginatedEtudiants = this.Etudiants.slice(startIndex, startIndex + this.pageSize);
  }

  // Changer de page
  changePage(newPage: number) {
    this.page = newPage;
    this.updatePaginatedUtilisateurs();
  }

  async deleteEtudiant(id: number) {
    const result = await Swal.fire({
      title: 'Confirmer la suppression',
      html: `<p>Vous allez supprimer l'étudiant <strong>ID ${id}</strong></p>
             <p class="text-danger">Cette action est irréversible !</p>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return this.adminService.deleteEtudiant(id).toPromise()
          .catch(error => {
            Swal.showValidationMessage(
              `Échec de suppression : ${error.message}`
            );
          });
      },
      allowOutsideClick: () => !Swal.isLoading()
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: 'Supprimé !',
        text: 'L\'étudiant a été supprimé avec succès.',
        icon: 'success',
        timer: 2000
      });
      this.loadEtudiants();
    }
  }

  // openVoirProduitsModal(user: any) {
  //   const modalRef = this.modalService.open(VoirproduitComponent, { centered: true, size: 'lg' });
  //   modalRef.componentInstance.selectedUser = user; // Passer l'utilisateur sélectionné
  //   modalRef.componentInstance.showProducts(user); // Charger les produits
  // }

  onsearch(){
    this.router.navigate(['/admin-dashboard/searchuser',this.searchQuery]);
  }
  openAjouterModal() {
    const modalRef = this.modalService.open(AjoutetudiantComponent, { centered: true, size: 'lg' });
    modalRef.result.then(
      (result) => {
        if (result === 'success') {
          this.loadEtudiants();
        }
      },
      (reason) => {
        console.log('Modal dismissed', reason);
      }
    );
  }

openModifierModal(user: any) {
  const modalRef = this.modalService.open(ModifieretudiantComponent);
  modalRef.componentInstance.user=user; // Ceci devrait bien passer

  modalRef.result.then((result) => {
    if (result === 'updated') {
      // Rafraîchir les données si besoin
      this.loadEtudiants();
    }
  });
}

}
