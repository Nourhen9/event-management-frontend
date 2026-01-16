import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event } from './event.service';
import { environment } from '../../environments/environment';

export interface Participant {
  id: number;
  nom: string;
  prenom: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class ParticipantService {
  private apiUrl = `${environment.apiUrl}/api/participants`;

  constructor(private http: HttpClient) { }

  getAllParticipants(): Observable<Participant[]> {
    return this.http.get<Participant[]>(this.apiUrl);
  }

  getParticipantById(id: number): Observable<Participant> {
    return this.http.get<Participant>(`${this.apiUrl}/${id}`);
  }

  getMesEvenements(): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.apiUrl}/mes-evenements`);
  }

  registerToEvent(eventId: number): Observable<Participant> {
    return this.http.post<Participant>(`${this.apiUrl}/inscription/${eventId}`, null);
  }

  unregisterFromEvent(eventId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/desinscrire/${eventId}`, null);
  }

  getParticipantsByEvent(eventId: number): Observable<Participant[]> {
    return this.http.get<Participant[]>(`${this.apiUrl}/evenement/${eventId}`);
  }

  getParticipantCount(eventId: number): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count/evenement/${eventId}`);
  }

  updateParticipant(id: number, participant: Participant): Observable<Participant> {
    return this.http.put<Participant>(`${this.apiUrl}/${id}`, participant);
  }

  deleteParticipant(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
