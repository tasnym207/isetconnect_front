import { Entreprise } from "./entreprise";

export class Offre {
    constructor(
        public id: number,
        public titre: string,
        public description: string,
        public duree: string,
        public zone: string,
        public active: boolean,
        public date_publication: Date,
        public type: string,
        public cvPath:string,
        public entreprise_id: number,  // Juste l'ID
        public entreprise?: Entreprise  // Objet entreprise complet (optionnel)
    ) {}
}
