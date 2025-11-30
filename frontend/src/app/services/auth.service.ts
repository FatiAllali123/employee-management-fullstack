import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  // Observable pour suivre l'état de connexion
  private currentUserSubject: BehaviorSubject<AuthResponse | null>;
  public currentUser: Observable<AuthResponse | null>;
  constructor(private http: HttpClient) {
    // Récupérer l'utilisateur du localStorage au démarrage
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<AuthResponse | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }
  // Getter pour la valeur actuelle de l'utilisateur
  public get currentUserValue(): AuthResponse | null {
    return this.currentUserSubject.value;
  }
  // Inscription
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request)
      .pipe(
        tap(response => {
          // Sauvegarder le token et les infos utilisateur
          localStorage.setItem('currentUser', JSON.stringify(response));
          this.currentUserSubject.next(response);
        })
      );
  }
  // Connexion
  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request)
      .pipe(
        tap(response => {
          localStorage.setItem('currentUser', JSON.stringify(response));
          this.currentUserSubject.next(response);
        })
      );
  }

  // Déconnexion
  logout(): void {
    // Supprimer le token du localStorage
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }
  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }
  // Récupérer le token
  getToken(): string | null {
    const user = this.currentUserValue;
    return user ? user.token : null;
  }
  // Récupérer le rôle de l'utilisateur
  getUserRole(): string | null {
    const user = this.currentUserValue;
    return user ? user.role : null;
  }
  // Récupérer le username
  getUsername(): string | null {
    const user = this.currentUserValue;
    return user ? user.username : null;
  }
}
