import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Offre } from './offre';
@Injectable({
  providedIn: 'root'
})
export class OffreService {
private currentOffre: Offre | null = null;
 private searchResults: Offre[] = [];
  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:8082/api/offres';

  getOffres(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }
   getOffresActive(): Observable<any> {
    return this.http.get(`${this.apiUrl}/actives`);
  }

  // getOffreById(id: number): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/${id}`);
  // }

    setCurrentOffre(offre: Offre): void {
    this.currentOffre = offre;
  }

  getCurrentOffre(): Offre | null {
    return this.currentOffre;
  }

  // CRUD Basics
  creerOffre(offre: Offre): Observable<Offre> {
    return this.http.post<Offre>(this.apiUrl, offre);
  }

  modifierOffre(id: number, offre: Offre): Observable<Offre> {
    return this.http.put<Offre>(`${this.apiUrl}/${id}`, offre);
  }

  supprimerOffre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getOffreById(id: number): Observable<Offre> {
    return this.http.get<Offre>(`${this.apiUrl}/${id}`);
  }

  getAllOffres(): Observable<Offre[]> {
    return this.http.get<Offre[]>(this.apiUrl);
  }

  // Postulation
  postuler(
    offreId: number,
    nomCandidat: string,
    email: string,
    telephone: string,
    cvFile: File
  ): Observable<any> {
    const formData = new FormData();
    formData.append('nomCandidat', nomCandidat);
    formData.append('email', email);
    formData.append('telephone', telephone || '');
    formData.append('cv', cvFile, cvFile.name);

    return this.http.post<any>(
      `${this.apiUrl}/${offreId}/postuler`,
      formData,
      {
        withCredentials: true,
        headers: new HttpHeaders({
          'Accept': 'application/json'
        })
      }
    ).pipe(
      catchError(error => {
        console.error('Erreur de postulation:', error);
        return throwError(() => ({
          status: 'error',
          message: error.error?.message || 'Une erreur inconnue est survenue'
        }));
      })
    );
  }

  // Recherche/Filtrage
  rechercherParTitre(titre: string): Observable<Offre[]> {
    const params = new HttpParams().set('titre', titre);
    return this.http.get<Offre[]>(`${this.apiUrl}/recherche`, { params });
  }

  rechercherParType(type: string): Observable<Offre[]> {
    return this.http.get<Offre[]>(`${this.apiUrl}/type/${type}`);
  }

  getOffresActives(): Observable<Offre[]> {
    return this.http.get<Offre[]>(`${this.apiUrl}/actives`);
  }

  // Statistiques
  compterOffresActives(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/stats/actives`);
  }

 // Méthode pour activer une offre
  activerOffre(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/activer/${id}`, {});
  }
  filtrerOffres(zone: string, duree: string, specialite: string): Observable<any> {
    let query = '?';
    if (zone) query += `zone=${zone}&`;
    if (duree) query += `duree=${duree}&`;
    if (specialite) query += `specialite=${specialite}&`;
    return this.http.get(`${this.apiUrl}/actives${query}`);
  }

   searchByZone(zone: string, offres: any[]): any[] {
    return offres.filter((offre) =>
      offre.zone.toLowerCase().includes(zone.toLowerCase())
    );
  }

  searchByDuree(duree: string, offres: any[]): any[] {
    return offres.filter((offre) =>
      offre.duree.toLowerCase().includes(duree.toLowerCase())
    );
  }

  searchBySpecialite(specialite: string, offres: any[]): any[] {
    return offres.filter((offre) =>
      offre.specialite.toLowerCase().includes(specialite.toLowerCase())
    );
  }

  searchByMultipleCriteria(zone: string, duree: string, specialite: string, offres: any[]): any[] {
    return offres.filter((offre) =>
      offre.zone.toLowerCase().includes(zone.toLowerCase()) &&
      offre.duree.toLowerCase().includes(duree.toLowerCase()) &&
      offre.specialite.toLowerCase().includes(specialite.toLowerCase())
    );
  }
   setSearchResults(results: Offre[]): void {
    this.searchResults = results;
  }

  getSearchResults(): Offre[] {
    return this.searchResults;
  }

  clearSearchResults(): void {
    this.searchResults = [];
  }
}
