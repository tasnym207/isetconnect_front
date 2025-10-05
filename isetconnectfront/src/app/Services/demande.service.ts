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
}
