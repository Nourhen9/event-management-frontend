import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Event {
  id?: number;
  titre: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  lieu: string;
  capaciteMax: number;
  organisateur?: any;
  category?: any;
}

export interface Category {
  id: number;
  nom: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = `${environment.apiUrl}/api/evenements`;

  constructor(private http: HttpClient) {}

  getEvents(categoryId?: number, keyword?: string): Observable<Event[]> {
    let params = new HttpParams();
    if (categoryId) params = params.set('categoryId', categoryId.toString());
    if (keyword && keyword.trim()) params = params.set('keyword', keyword.trim());
    
    return this.http.get<Event[]>(this.apiUrl, { params });
  }
 // Récupérer tous les événements
  getAllEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.apiUrl);
  }
  getEvent(id: number): Observable<Event> {
    return this.http.get<Event>(`${this.apiUrl}/${id}`);
  }

  getEventsByOrganizer(organizerId: number): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.apiUrl}/organisateur/${organizerId}`);
  }

  getEventsByOrganizerUsername(username: string): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.apiUrl}/organisateur/username/${username}`);
  }

  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }

  updateEvent(id: number, event: Event): Observable<Event> {
    return this.http.put<Event>(`${this.apiUrl}/${id}`, event);
  }

  deleteEvent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.apiUrl}/api/categories`)
      .pipe(
        tap(data => console.log('✓ Catégories chargées:', data)),
        catchError(error => {
          console.error('✗ Erreur catégories:', error);
          return throwError(() => error);
        })
      );
  }
}