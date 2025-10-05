import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemandeService } from '../../Services/demande.service';
import { AdminService } from '../../Services/admin.service';
@Component({
  selector: 'app-demandesdesstages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './demandesdesstages.component.html',
  styleUrl: './demandesdesstages.component.css'
})
export class DemandesdesstagesComponent implements OnInit {
  demandes : any[] = [];

  constructor(private demandeservice:DemandeService,private adminservice:AdminService) { }
  ngOnInit(): void {
    this.getDemandes();
  }

public getDemandes(): void {
  this.demandeservice.getDemandes().subscribe({
    next: (data) => {
      this.demandes = data;
      console.log('Demandes:', this.demandes);
    },
    error: (err) => console.error('Erreur API:', err)
  });
}
getEtudiantById(id: number): void {
  this.adminservice.getEtudiantById(id).subscribe({
    next: (data) => {
      console.log('Etudiant:', data);
      // Handle the data as needed here
    },
    error: (err) => console.error('Erreur API:', err)
  });
}

accepterDemande(id: number, commentaire: string): void {
  this.adminservice.accepterDemandeStage(id, commentaire || '').subscribe({
    next: () => {
      alert('Demande acceptée avec succès');
      this.getDemandes();
    },
    error: (err) => console.error('Erreur lors de l\'acceptation', err)
  });
}

refuserDemande(id: number, commentaire: string): void {
  if (!commentaire) {
    alert('Veuillez saisir un commentaire avant de refuser');
    return;
  }

  this.adminservice.refuserDemandeStage(id, commentaire).subscribe({
    next: () => {
      alert('Demande refusée avec succès');
      this.getDemandes();
    },
    error: (err) => console.error('Erreur lors du refus', err)
  });
}

  ajouterCommentaire(demande: any): void {
    if (demande.commentaire) {
      // Ajouter ici l'appel API pour enregistrer le commentaire
      console.log(`Commentaire ajouté: ${demande.commentaire}`);
    }
  }

  // envoyerDocument(id: number): void {
  //   const demande = this.demandes.find(d => d.id === id);
  //   if (demande) {
  //     // Ajouter ici la logique pour envoyer le document à l'étudiant
  //     console.log(`Document envoyé pour la demande ${id}`);
  //     // Exemple: this.emailService.envoyerDocument(demande);
  //   }
  // }
  // gestion-demandes-stage.component.ts
// gestion-demandes-stage.component.ts
traiterDemande(id: number, action: string, commentaire: string) {
  if (action === 'accept') {
    this.adminservice.accepterDemandeStage(id, commentaire || '').subscribe({
      next: () => {
        alert('Demande acceptée avec succès');
        this.actualiserDemandes();
      },
      error: (err) => {
        console.error('Erreur:', err);
        alert('Échec de l\'acceptation');
      }
    });
  } else {
    if (!commentaire?.trim()) {
      alert('Veuillez saisir un commentaire');
      return;
    }

    this.adminservice.refuserDemandeStage(id, commentaire).subscribe({
      next: () => {
        alert('Demande refusée avec succès');
        this.actualiserDemandes();
      },
      error: (err) => {
        console.error('Erreur:', err);
        alert('Échec du refus');
      }
    });
  }
}
actualiserDemandes() {
  this.demandeservice.getDemandes().subscribe({
    next: (data) => this.demandes = data,
    error: (err) => console.error('Erreur chargement', err)
  });
}
}

