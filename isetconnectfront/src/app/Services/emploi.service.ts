// emploi.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmploiService {
  private apiUrl = 'http://localhost:8082/api/documents';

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
}
