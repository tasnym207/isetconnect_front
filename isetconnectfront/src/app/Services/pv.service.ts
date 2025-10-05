import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PvService {
  private apiUrl = 'http://localhost:8082/api/documents';

  constructor(private http: HttpClient) { }

  // Méthode pour uploader un PV de moyenne
  uploadPvMoyenne(file: File, classe: string, semestre: string, description: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'PV'); // Différence clé avec EmploiService
    formData.append('classe', classe);
    formData.append('semestre', semestre);
    formData.append('description', description);

    return this.http.post(this.apiUrl, formData);
  }

  // Récupérer tous les PV de moyenne
  getPvMoyennes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/type/PV`);
  }

  // Supprimer un PV de moyenne
  deletePvMoyenne(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Changer la visibilité d'un PV
  togglePvVisibility(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/visibility`, {});
  }

  // Télécharger un PV spécifique
  downloadPv(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/download`, {
      responseType: 'blob'
    });
  }
}
