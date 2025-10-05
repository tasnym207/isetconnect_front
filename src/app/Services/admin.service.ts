import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private readonly http:HttpClient) { }
  private apiUrl = 'http://localhost:8082/api/gestionadmin';


  getEtudiants() {
    return this.http.get<any[]>(`${this.apiUrl}/etudiants`);
  }
  getEtudiantById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/etudiants/${id}`);
  }
  addEtudiant(etudiant: any) {
    return this.http.post(`${this.apiUrl}/etudiants/create`, etudiant);
  }
  updateEtudiant(etudiant: any) {
    return this.http.put(`${this.apiUrl}/etudiants`, etudiant);
  }
  deleteEtudiant(id: number) {
    return this.http.delete(`${this.apiUrl}/etudiants/delete/${id}`);
  }

  countEtudiant(){
    return this.http.get<number>(`${this.apiUrl}/count`);
  }

 // admin.service.ts
 accepterDemandeStage(id: number, commentaire: string) {
  const url = `${this.apiUrl}/demandes/${id}/accepter`;

  // Créez les paramètres comme dans Postman
  const params = new HttpParams().set('commentaire', commentaire);

  return this.http.put(url, null, { params });
}

refuserDemandeStage(id: number, raison: string) {
  const url = `${this.apiUrl}/demandes/${id}/refuser`;
  const params = new HttpParams().set('raison', raison);

  return this.http.put(url, null, { params });
}

 // Méthodes pour les bulletins de notes
 uploadMoyenne(formData: FormData): Observable<any> {
  return this.http.post(`${this.apiUrl}/moyennes`, formData);
}

getMoyennes(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/moyennes`);
}

deleteMoyenne(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/moyennes/${id}`);
}
}

