import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OffreService } from '../../Services/offre.service';
import{ AuthService } from '../../Services/auth.service';
import { EntrepriseService } from '../../Services/entreprise.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-deposeroffre',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './deposeroffre.component.html',
  styleUrl: './deposeroffre.component.css'
})
export class DeposeroffreComponent {
 offreForm!: FormGroup;
  currentUser: any;

  constructor(
    private fb: FormBuilder,
    private offreService: OffreService,
    private authService: AuthService,
    private entrepriseService: EntrepriseService
  ) {}

  ngOnInit(): void {
    // Récupérer l'utilisateur connecté
    this.currentUser = this.authService.getCurrentUser();

    this.offreForm = this.fb.group({
      titre: ['', Validators.required],
      description: ['', Validators.required],
      duree: ['', Validators.required],
      type: ['', Validators.required],
      zone: ['', Validators.required]
    });
  }

async submitOffre(): Promise<void> {
  // Vérification du formulaire
  if (this.offreForm.invalid) {
    await Swal.fire({
      icon: 'error',
      title: 'Formulaire incomplet',
      text: 'Veuillez remplir tous les champs obligatoires',
      confirmButtonColor: '#3085d6'
    });
    return;
  }

  // Vérification de l'utilisateur
  if (!this.currentUser?.id) {
    await Swal.fire({
      icon: 'error',
      title: 'Accès refusé',
      text: 'Vous devez être connecté en tant qu\'entreprise pour publier une offre',
      confirmButtonColor: '#3085d6'
    });
    return;
  }

  // Confirmation avant envoi
  const confirmation = await Swal.fire({
    title: 'Confirmer la publication',
    text: 'Voulez-vous vraiment publier cette offre ?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Oui, publier',
    cancelButtonText: 'Annuler'
  });

  if (!confirmation.isConfirmed) {
    return;
  }

  // Préparation des données
  const offreData = {
    ...this.offreForm.value,
    entreprise: { id: this.currentUser.id }
  };

  try {
    // Affichage du loader pendant l'envoi
    Swal.fire({
      title: 'Publication en cours',
      html: 'Veuillez patienter...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    // Envoi de la requête
    const response = await this.offreService.creerOffre(offreData).toPromise();

    // Message de succès
    await Swal.fire({
      icon: 'success',
      title: 'Offre publiée !',
      text: 'Votre offre a été publiée avec succès',
      confirmButtonColor: '#3085d6'
    });

    // Réinitialisation du formulaire
    this.offreForm.reset();

  } catch (error) {
    console.error('Erreur:', error);

    // Message d'erreur
    await Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: 'Une erreur est survenue lors de la publication de l\'offre',
      confirmButtonColor: '#3085d6',
      footer: this.getErrorMessage(error) // Méthode personnalisée pour les détails
    });
  }
}

// Méthode pour extraire le message d'erreur
private getErrorMessage(error: any): string {
  if (error?.error?.message) {
    return error.error.message;
  }
  return 'Erreur technique - veuillez réessayer plus tard';
}

}
