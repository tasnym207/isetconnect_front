import { Entreprise } from "./entreprise";

export enum TypeDemande {
    STAGE,
    ALTERNANCE,
    EMPLOI
  }
  
  export enum DemandeStatus {
    EN_ATTENTE = 'EN_ATTENTE',
    VALIDEE = 'VALIDEE',
    REJETEE = 'REJETEE'
  }
  
  export class Demande {
    constructor(
      public id: number,
      public DateDebut: Date,
      public DateFin: Date,
      public type: TypeDemande,
      public status: DemandeStatus = DemandeStatus.EN_ATTENTE,
      public NbreStageValide: number | null,
      public NbreStageEchouee: number | null,
      public commentaire: string | null,
      public etudiant: Etudiant | null,
      public entreprise: Entreprise | null
    ) {}
  }
  
  // Si vous avez besoin du modèle Etudiant
  export class Etudiant {
    constructor(
      public id: number,
      // autres propriétés...
    ) {}
  }