// infosetudiant.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '../../Services/admin.service';
import { EmploiService } from '../../Services/emploi.service';
import { CommonModule, DatePipe } from '@angular/common';
import { PvService } from '../../Services/pv.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-infosetudiant',
  standalone: true,
  imports: [CommonModule,FormsModule, ReactiveFormsModule,DatePipe],
  templateUrl: './infosetudiant.component.html',
  styleUrls: ['./infosetudiant.component.css']
})
export class InfosetudiantComponent implements OnInit {
  showEmploiForm = false;
  // Removed duplicate declaration of showMoyenneForm
  classes: any[] = [];
  emplois: any[] = [];
  emploiForm: FormGroup;
 // Bulletins de notes
 showMoyenneForm = false;
 moyennes: any[] = [];
 moyenneForm: FormGroup;
  constructor(
    private adminService: AdminService,
    private emploiService: EmploiService,
    private fb: FormBuilder,
    private pvService: PvService // Assuming you have a service for PVs as well
  ) {
    this.emploiForm = this.fb.group({
      file: [null, Validators.required],
      classe: ['', Validators.required],
      semestre: ['S1', Validators.required],
      description: ['', Validators.required]
    });

    this.moyenneForm = this.fb.group({
      file: [null, Validators.required],
      classe: ['', Validators.required],
      semestre: ['S1', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadClasses();
    this.loadEmplois();
    this.loadMoyennes();
  }

  loadClasses() {
    this.adminService.getEtudiants().subscribe({
      next: (data: any[]) => {
        const uniqueClasses = new Set<string>();
        data.forEach(etudiant => uniqueClasses.add(etudiant.classe));
        this.classes = Array.from(uniqueClasses);
      },
      error: (err) => console.error('Erreur API:', err)
    });
  }

  loadEmplois() {
    this.emploiService.getEmplois().subscribe({
      next: (data) => this.emplois = data,

      error: (err) => console.error('Erreur chargement emplois:', err)
    });
  }
// loadEmplois(): void {
//   this.emploiService.getEmplois().subscribe({
//     next: (emplois) => {
//       this.emplois = emplois.map((e: { chemin_fichier: string; date_upload: string }) => ({
//         ...e,
//         imageUrl: this.emploiService.getDocumentUrl(e.chemin_fichier),
//         date_upload: new Date(e.date_upload) // Assurez-vous que le champ correspond
//       }));
//     },
//     error: (err) => console.error('Erreur:', err)
//   });
// }

  toggleEmploiForm() {
    this.showEmploiForm = !this.showEmploiForm;
    if (this.showEmploiForm) this.showMoyenneForm = false;
  }

  onEmploiFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.emploiForm.patchValue({ file });
      this.emploiForm.get('file')?.updateValueAndValidity();
    }
  }

  submitEmploi() {
    if (this.emploiForm.valid) {
      // Affiche un loader pendant l'upload
      Swal.fire({
        title: 'Envoi en cours',
        html: 'Téléversement de l\'emploi du temps...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      const formData = new FormData();
      formData.append('file', this.emploiForm.get('file')?.value);
      formData.append('type', 'EMPLOI'); // Ajout du type pour le backend
      formData.append('classe', this.emploiForm.get('classe')?.value);
      formData.append('semestre', this.emploiForm.get('semestre')?.value);
      formData.append('description', this.emploiForm.get('description')?.value);

      this.emploiService.uploadEmploiTemps(
        this.emploiForm.get('file')?.value,
        this.emploiForm.get('classe')?.value,
        this.emploiForm.get('semestre')?.value,
        this.emploiForm.get('description')?.value
      ).subscribe({
        next: (response) => {
          Swal.fire({
            icon: 'success',
            title: 'Succès !',
            text: 'L\'emploi du temps a été enregistré',
            showConfirmButton: true,
            confirmButtonColor: '#3085d6',
            timer: 3000 // Disparaît après 3 secondes
          });
          this.loadEmplois();
          this.resetEmploiForm();
        },
        error: (err) => {
          console.error('Erreur upload', err);
          Swal.fire({
            icon: 'error',
            title: 'Échec de l\'envoi',
            text: err.error?.message || 'Une erreur est survenue lors de l\'envoi',
            confirmButtonColor: '#d33'
          });
        }
      });
    } else {
      // Notification si formulaire invalide
      Swal.fire({
        icon: 'warning',
        title: 'Formulaire incomplet',
        text: 'Veuillez remplir tous les champs obligatoires',
        confirmButtonColor: '#ffc107'
      });
    }
  }
  resetEmploiForm() {
    this.emploiForm.reset({
      semestre: 'S1',
      classe: '',
      description: ''
    });
    this.showEmploiForm = false;
  }

  deleteEmploi(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet emploi du temps ?')) {
      this.emploiService.deleteEmploi(id).subscribe({
        next: () => {
          this.emplois = this.emplois.filter(e => e.id !== id);
        },
        error: (err) => console.error('Erreur suppression', err)
      });
    }
  }

  toggleVisibility(id: number) {
    this.emploiService.toggleVisibility(id).subscribe({
      next: () => {
        const emploi = this.emplois.find(e => e.id === id);
        if (emploi) {
          emploi.visible = !emploi.visible;
        }
      },
      error: (err) => console.error('Erreur visibilité', err)
    });
  }
// Méthodes pour les bulletins de notes
toggleMoyenneForm() {
  this.showMoyenneForm = !this.showMoyenneForm;
  if (!this.showMoyenneForm) {
    this.moyenneForm.reset();
  }
}

onMoyenneFileChange(event: any) {
  if (event.target.files.length > 0) {
    const file = event.target.files[0];
    this.moyenneForm.patchValue({
      file: file
    });
  }
}

// Dans votre composant (ex: admin-dashboard.component.ts)
submitMoyenne() {
  if (this.moyenneForm.valid) {
    // Afficher un loader pendant l'upload
    Swal.fire({
      title: 'Envoi en cours',
      html: 'Téléversement du bulletin de notes...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const formData = new FormData();
    formData.append('file', this.moyenneForm.get('file')?.value);
    formData.append('type', 'PV');
    formData.append('classe', this.moyenneForm.get('classe')?.value);
    formData.append('semestre', this.moyenneForm.get('semestre')?.value);
    formData.append('description', this.moyenneForm.get('description')?.value);

    this.pvService.uploadPvMoyenne(
      this.moyenneForm.get('file')?.value,
      this.moyenneForm.get('classe')?.value,
      this.moyenneForm.get('semestre')?.value,
      this.moyenneForm.get('description')?.value
    ).subscribe({
      next: (response) => {
        Swal.fire({
          icon: 'success',
          title: 'Succès!',
          text: 'Le bulletin de notes a été enregistré avec succès',
          confirmButtonColor: '#3085d6',
        });
        this.loadMoyennes();
        this.resetMoyenneForm();
      },
      error: (err) => {
        console.error('Erreur:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: "Échec de l'enregistrement du bulletin",
          confirmButtonColor: '#d33',
        });
      }
    });
  } else {
    Swal.fire({
      icon: 'warning',
      title: 'Formulaire incomplet',
      text: 'Veuillez remplir tous les champs requis',
      confirmButtonColor: '#3085d6',
    });
  }
}

resetMoyenneForm() {
  this.moyenneForm.reset({
    semestre: 'S1',
    classe: '',
    session: 'Principale',
    annee: ''
  });
  this.showMoyenneForm = false;
}

deleteMoyenne(id: number) {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce bulletin de notes ?')) {
    this.pvService.deletePvMoyenne(id).subscribe({
      next: () => {
        this.moyennes = this.moyennes.filter(m => m.id !== id);
      },
      error: (err) => console.error('Erreur suppression PV', err)
    });
  }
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

