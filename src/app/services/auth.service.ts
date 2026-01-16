import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface LoginResponse {
  token: string;
}

export interface User {
  id?: number;
  username?: string; // Make username optional as 'sub' might be used
  email?: string; // Make email optional
  role?: string;
  sub?: string; // Add sub for username
  exp?: number; // Add exp for expiration
  iat?: number; // Add iat for issued at
  authorities?: { authority: string }[]; // Add authorities for roles
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';
  private tokenSubject = new BehaviorSubject<string | null>(null);
  public token$ = this.tokenSubject.asObservable();

  constructor(private http: HttpClient) {
    this.tokenSubject.next(this.getToken()); // Initialize tokenSubject with the token from localStorage
  }

  // ===== LOGIN =====
  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { username, password })
      .pipe(tap(response => this.saveToken(response.token)));
  }

  // ===== REGISTER PARTICIPANT =====
  registerParticipant(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register/participant`, {
      prenom: data.prenom,
      nom: data.nom,
      email: data.email,
      username: data.username,
      password: data.password
    });
  }

  // ===== REGISTER ORGANISATEUR =====
  registerOrganisateur(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register/organisateur`, {
      prenom: data.prenom,
      nom: data.nom,
      email: data.email,
      username: data.username,
      password: data.password,
      organisation: data.organisation || null
    });
  }

  // ===== TOKEN MANAGEMENT =====
  private saveToken(token: string): void {
    localStorage.setItem('auth_token', token);
    this.tokenSubject.next(token);
  }

  getToken(): string | null {
    const token = localStorage.getItem('auth_token');
    return token;
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (token) {
      // Optionally, add logic here to check if the token is expired
      // For example, by decoding it and checking the 'exp' claim
      const decodedToken = this.getUserFromToken();
      if (decodedToken && decodedToken.exp) {
        const expirationDate = new Date(0);
        expirationDate.setUTCSeconds(decodedToken.exp);
        if (expirationDate.valueOf() > new Date().valueOf()) {
          return true; // Token is valid and not expired
        }
      }
      // If token is expired or invalid, clear it
      this.logout();
      return false;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.tokenSubject.next(null);
  }

  // Décoder JWT pour extraire les infos utilisateur
  getUserFromToken(): User | null { // Specify return type as User | null
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decoded: any = JSON.parse(atob(payload));
      
      // Extract role from authorities claim
      let role: string | undefined;
      if (decoded.authorities && Array.isArray(decoded.authorities) && decoded.authorities.length > 0) {
        role = decoded.authorities[0].authority; // Assuming role is in the first authority
      }

      return {
        id: decoded.id, // Assuming 'id' is in the token payload
        username: decoded.sub || decoded.username, // 'sub' is common for username
        email: decoded.email, // Assuming 'email' is in the token payload
        role: role,
        exp: decoded.exp,
        iat: decoded.iat,
        sub: decoded.sub,
        authorities: decoded.authorities
      };
    } catch (e) {
      console.error('Error decoding token:', e);
      return null;
    }
  }
}