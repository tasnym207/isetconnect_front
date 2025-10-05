import { Demande } from "./demande";

export class Entreprise {
    constructor(
      public id: number,
      public nom: string,
      public secteur: string,
      public adresse: string,
      public EmailRH: string,
      public motdepasse: string,
      public role: string = 'ENTREPRISE',
      public demandes: Demande[] = []
    ) {}
  }