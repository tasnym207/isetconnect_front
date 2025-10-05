import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class OffreService {

  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:8082/api/offres';

  getOffres(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  getOffreById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
