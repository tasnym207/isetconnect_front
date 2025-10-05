import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminService } from '../../Services/admin.service';
import Swal from 'sweetalert2';
@Component({
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './ajoutetudiant.component.html',
  styleUrl: './ajoutetudiant.component.css'
})
export class AjoutetudiantComponent {
  etudiantForm!: FormGroup;
 Etudiants: any[] = [];
  successMessage: string | null = null;
  errorMessage: string | null = null;
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.etudiantForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      genre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      classe: ['', Validators.required],
      departement: ['', Validators.required],
      filiere: ['', Validators.required]
    });
  }

  submitEtudiant() {
    if (this.etudiantForm.valid) {
      // Confirmation avec SweetAlert avant l'envoi
      Swal.fire({
        title: 'Confirmer l\'ajout',
        text: 'Voulez-vous vraiment ajouter cet étudiant ?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Oui, ajouter',
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          // Si l'utilisateur confirme
          this.adminService.addEtudiant(this.etudiantForm.value).subscribe({

            next: (response) => {

              // Message de succès
              Swal.fire({
                title: 'Succès !',
                text: 'L\'étudiant a été ajouté avec succès',
                icon: 'success',
                confirmButtonText: 'OK'
              });
              this.activeModal.close(response);
               this.loadEtudiants()
            },
            error: (err) => {
              console.error('Erreur lors de l\'ajout:', err);
              // Message d'erreur
              Swal.fire({
                title: 'Erreur !',
                text: 'Une erreur est survenue lors de l\'ajout de l\'étudiant',
                icon: 'error',
                confirmButtonText: 'OK'
              });
            }
          });
        }
      });
    } else {
      this.markFormGroupTouched(this.etudiantForm);
      // Message d'avertissement si le formulaire est invalide
      Swal.fire({
        title: 'Formulaire incomplet',
        text: 'Veuillez remplir tous les champs obligatoires',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  loadEtudiants() {
    this.adminService.getEtudiants().subscribe({
      next: (data: any) => {
        console.log('Structure des données:', JSON.stringify(data));
        this.Etudiants = data;

      },
      error: (err) => {
        console.error('Erreur API:', err);
        this.errorMessage = 'Erreur lors du chargement des étudiants.';
      }
    });
  }
}
