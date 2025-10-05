import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminService } from '../../Services/admin.service';
import { AuthService } from '../../Services/auth.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-modifieretudiant',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './modifieretudiant.component.html',
  styleUrl: './modifieretudiant.component.css'
})
export class ModifieretudiantComponent {
   etudiantForm!: FormGroup;
  etudiantId!: number;

  // Utilisez @Input() pour recevoir les données utilisateur
  @Input() user: any;
login: string = '';
telephone: string = '';
classe: string = '';
filiere: string = '';
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private adminService: AdminService,
    private authService: AuthService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    // Chargez les données seulement si l'utilisateur existe
    if (this.user) {

      this.etudiantId = this.user.id; // Assurez-vous que l'ID est correct
      this.login = this.user.email;
      this.telephone = this.user.telephone;
      this.classe = this.user.classe;
      this.filiere = this.user.filiere;
      console.log('ID de l\'étudiant:', this.etudiantId);
      console.log('Données de l\'étudiant:', this.user);
      console.log('Login:', this.login);
      console.log('Téléphone:', this.telephone);
      console.log('Classe:', this.classe);
      console.log('Filière:', this.filiere);

      // Chargez les données de l'étudiant

    }
  }

  initForm(): void {
    this.etudiantForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      genre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      classe: ['', Validators.required],
      departement: ['', Validators.required],
      filiere: ['', Validators.required],
    });
  }

 submitEtudiant(event: Event): void {
  event.preventDefault();

  if (this.etudiantForm.valid) {
    Swal.fire({
      title: 'Confirmer la modification',
      text: 'Voulez-vous vraiment modifier les informations de cet étudiant?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, modifier',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.adminService.updateEtudiant(this.user).subscribe({
          next: (response) => {
            Swal.fire({
              title: 'Succès!',
              text: 'Modification effectuée avec succès',
              icon: 'success'
            });
            this.activeModal.close('updated');
          },
          error: (error) => {
            Swal.fire({
              title: 'Erreur!',
              text: 'Échec de la modification',
              icon: 'error'
            });
          }
        });
      }
    });
  } else {
    Swal.fire({
      title: 'Formulaire invalide',
      text: 'Veuillez corriger les erreurs dans le formulaire',
      icon: 'warning'
    });
  }
}
}
