import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // private apiUrl = 'http://localhost:8082/api/auth/login';
  private currentUser: any = null;

  // constructor(private http: HttpClient, private router: Router) {}

  // login(username: string, password: string): Observable<any> {
  //   const headers = new HttpHeaders({
  //     'Content-Type': 'application/json'
  //   });

  //   return this.http.post(this.apiUrl, { login: username, password }, { headers })
  //     .pipe(
  //       catchError(error => {
  //         return throwError(() => new Error(
  //           error.status === 401
  //             ? 'Invalid username or password'
  //             : 'Login failed. Please try again later.'
  //         ));
  //       })
  //     );
  // }

  // setCurrentUser(user: any) {
  //   this.currentUser = user;
  //   localStorage.setItem('currentUser', JSON.stringify(user));
  //   localStorage.setItem('role', user.role);
  // }

  getCurrentUser(): any {
    if (!this.currentUser) {
      const userJson = localStorage.getItem('currentUser');
      if (userJson) {
        this.currentUser = JSON.parse(userJson);
      }
    }
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // logout() {
  //   localStorage.removeItem('currentUser');
  //   localStorage.removeItem('role');
  //   this.currentUser = null;
  //   this.router.navigate(['/login']);
  // }

  private apiUrl = 'http://localhost:8082/api/auth/login';

  constructor(private http: HttpClient, private router: Router) {}

  login(login: string, motdepasse: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post(this.apiUrl, { login, motdepasse }, { headers })
      .pipe(
        catchError(error => throwError(() => new Error('Login failed')))
      );
  }

  setCurrentUser(user: any) {
    this.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('role', user.role);
     console.log('Utilisateur connecté :', this.currentUser);
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
    this.currentUser = null;
  }
}
