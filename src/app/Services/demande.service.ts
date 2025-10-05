import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:8082/demande';

  getDemandes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getDemandeByIdEtudiant(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/etudiant/${id}`);
  }

  coutNbStageValidee(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stat/stages-valides`);
  }
  coutNbStageRefusee(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stat/stages-echoues`);
  }

  createDemande(demande: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(this.apiUrl, demande, { headers });
  }
}

