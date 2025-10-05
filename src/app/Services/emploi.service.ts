// emploi.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmploiService {
  private apiUrl = 'http://localhost:8082/api/documents';
    private fileApiUrl = 'http://localhost:8082/api/files'; // Adaptez selon votre configuration

  constructor(private http: HttpClient) { }

  uploadEmploiTemps(file: File, classe: string, semestre: string, description: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'EMPLOI');
    formData.append('classe', classe);
    formData.append('semestre', semestre);
    formData.append('description', description);

    return this.http.post(this.apiUrl, formData);
  }

  getEmplois(): Observable<any> {
    return this.http.get(`${this.apiUrl}/type/EMPLOI`);
  }

  deleteEmploi(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  toggleVisibility(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/visibility`, {});
  }

  getDocumentUrl(chemin: string): string {
  if (!chemin) return 'assets/images/placeholder.png';

  // Extraire le nom du fichier
  const filename = chemin.split('\\').pop()?.split('/').pop();

  // Utiliser le endpoint /files de votre backend
  return `${this.fileApiUrl}/view?filePath=uploads/${encodeURIComponent(filename || '')}`;
}
  uploadCV(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'CV');
    formData.append('description', 'CV');

    return this.http.post(this.apiUrl, formData, {
      reportProgress: true,
      responseType: 'json'
    });
  }

  uploadLETTREAFFECTATION(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'ACCORD');
    formData.append('description', 'LETTREAFFECTATION');

    return this.http.post(this.apiUrl, formData, {
      reportProgress: true,
      responseType: 'json',
      observe: 'events'     // Reçoit tous les événements HTTP
    });
  }





  uploadRAPPORT(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'RAPPORT');
    formData.append('description', 'RAPPORT');

    return this.http.post(this.apiUrl, formData, {
      reportProgress: true,
      responseType: 'json'
    });
  }

   getLETTREAFFECTATION(): Observable<any> {
    return this.http.get(`${this.apiUrl}/type/LETTREAFFECTATION`);
  }

  getRAPPORT(): Observable<any> {
    return this.http.get(`${this.apiUrl}/type/RAPPORT`);
  }

   getCv(): Observable<any> {
    return this.http.get(`${this.apiUrl}/type/CV`);
  }
}
