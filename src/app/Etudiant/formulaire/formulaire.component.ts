import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmploiService } from '../../Services/emploi.service';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './formulaire.component.html',
  styleUrls: ['./formulaire.component.css']
})
export class FormulaireComponent {
  emploiForm: FormGroup;
  uploadProgress: number | null = null;
  uploadMessage: string | null = null;
  isUploading = false;

  constructor(
    private emploiService: EmploiService,
    private fb: FormBuilder
  ) {
    this.emploiForm = this.fb.group({
      file: [null, Validators.required]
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
      this.uploadMessage = 'Veuillez sélectionner un fichier';
      return;
    }

    const file = this.emploiForm.get('file')?.value;
    this.isUploading = true;
    this.uploadMessage = null;
    this.uploadProgress = 0;

    this.emploiService.uploadCV(file).subscribe({
      next: (event: any) => {
        if (event.type === 1 && event.loaded && event.total) {
          // Calcul du pourcentage de progression
          this.uploadProgress = Math.round(100 * event.loaded / event.total);
        } else if (event.body) {
          // Upload terminé
          this.uploadMessage = 'CV';
          this.uploadProgress = null;
          this.isUploading = false;
          this.emploiForm.reset();
        }
      },
      error: (err) => {
        console.error('Erreur serveur:', err);
        this.uploadMessage = `Erreur lors de l'upload: ${err.message}`;
        this.uploadProgress = null;
        this.isUploading = false;
      }
    });
  }
}
