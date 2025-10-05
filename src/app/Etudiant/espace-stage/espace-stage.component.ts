import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmploiService } from '../../Services/emploi.service';
import Swal from 'sweetalert2';
import { DemandeService } from '../../Services/demande.service';
import { AuthService } from '../../Services/auth.service';
@Component({
  selector: 'app-espace-stage',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './espace-stage.component.html',
  styleUrl: './espace-stage.component.css'
})
export class EspaceStageComponent implements OnInit {
   isLoading = false; // Pour gérer l'état de chargement
  // cvFile: File | null = null;

  // constructor(private router: Router) {}

  // onFileSelected(event: any) {
  //   this.cvFile = event.target.files[0];
  // }

  // submit() {
  //   if (!this.cvFile) return;

  //   this.router.navigate(['/admin'], {
  //     state: { cvFile: this.cvFile }
  //   });
  // }
    ngOnInit(): void {
const currentUser = this.authService.getCurrentUser();
const etudiantId = currentUser?.id;
console.log('ID de l\'étudiant connecté :', etudiantId);
this.getDemandes(etudiantId);
  }
    emploiForm: FormGroup;
    stageForm: FormGroup;
    uploadProgress: number | null = null;
    uploadMessage: string | null = null;
    isUploading = false;
    demandes: any;


    constructor(
      private emploiService: EmploiService,
      private fb: FormBuilder,
      private demandeservice:DemandeService,
      private authService: AuthService,
    ) {
      this.emploiForm = this.fb.group({
        file: [null, Validators.required]
      });
          this.stageForm = this.fb.group({
        entreprise: ['', Validators.required],
        dateDebut: ['', Validators.required],
        dateFin: ['', Validators.required],
        typeStage: ['', Validators.required]
    });
    }

    onFileChange(event: any) {
      if (event.target.files.length > 0) {
        const file = event.target.files[0];
        this.emploiForm.patchValue({
          file: file
        });
        this.emploiForm.get('file')?.updateValueAndValidity();
      }
    }

    submitCV() {
  if (this.emploiForm.invalid) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: 'Veuillez sélectionner un fichier valide',
      confirmButtonColor: '#3085d6'
    });
    return;
  }

  const file = this.emploiForm.get('file')?.value;
  this.isUploading = true;
  this.uploadMessage = null;
  this.uploadProgress = 0;

  // Afficher une alerte de progression
  let timerInterval: any;
  Swal.fire({
    title: 'Upload en cours...',
    html: `Progression: <b>${this.uploadProgress}%</b>`,
    timerProgressBar: true,
    didOpen: () => {
      Swal.showLoading();
      timerInterval = setInterval(() => {
        const content = Swal.getHtmlContainer();
        if (content) {
          content.querySelector('b')!.textContent = `${this.uploadProgress}%`;
        }
      }, 100);
    },
    willClose: () => {
      clearInterval(timerInterval);
    }
  });

  this.emploiService.uploadLETTREAFFECTATION(file).subscribe({
    next: (event: any) => {
      if (event.type === 1 && event.loaded && event.total) {
        this.uploadProgress = Math.round(100 * event.loaded / event.total);
      } else if (event.body) {
        clearInterval(timerInterval);
        Swal.fire({
          icon: 'success',
          title: 'Succès!',
          text: 'Votre fichier a été uploadé avec succès',
          confirmButtonColor: '#3085d6'
        });
        this.uploadMessage = 'LETTREAFFECTATION';
        this.uploadProgress = null;
        this.isUploading = false;
        this.emploiForm.reset();
      }
    },
    error: (err: any) => {
      console.error('Erreur serveur:', err);
      clearInterval(timerInterval);
      Swal.fire({
        icon: 'error',
        title: 'Échec de l\'upload',
        text: `Une erreur est survenue: ${err.message || 'Erreur inconnue'}`,
        confirmButtonColor: '#3085d6'
      });
      this.uploadMessage = null;
      this.uploadProgress = null;
      this.isUploading = false;
    }
  });
}

public getDemandes(etudiantId: number | undefined): void {
  if (!etudiantId) {
    console.error('L\'ID de l\'étudiant est indéfini.');
    return;
  }
  this.demandeservice.getDemandeByIdEtudiant(etudiantId).subscribe({
    next: (data) => {
      this.demandes = data;
      console.log('Demandes:', this.demandes);
    },
    error: (err) => console.error('Erreur API:', err)
  });
}
async submitStageInfo() {
  if (this.stageForm.invalid) {
    this.markFormGroupTouched(this.stageForm);
    return;
  }

  try {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.id) {
      Swal.fire('Erreur', 'Aucun étudiant connecté trouvé', 'error');
      return;
    }

    const demandeRequest = {
      entreprisenom: this.stageForm.value.entreprise,
      dateDebut: new Date(this.stageForm.value.dateDebut), // Conversion en Date JavaScript
      dateFin: new Date(this.stageForm.value.dateFin),     // Conversion en Date JavaScript
      type: this.stageForm.value.typeStage,
      etudiant: {
        id: currentUser.id
      }
    };

    console.log('Données envoyées:', demandeRequest);

    const response = await this.demandeservice.createDemande(demandeRequest).toPromise();

    Swal.fire('Succès!', 'Demande créée avec succès', 'success');
    this.stageForm.reset();

  } catch (error) {
    console.error('Erreur:', error);
    const errorMessage = (error as any)?.error?.message || 'Échec de la création de la demande';
    Swal.fire('Erreur', errorMessage, 'error');
  }
}

  // Méthode utilitaire pour marquer tous les champs comme touchés
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
