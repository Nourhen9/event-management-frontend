import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Evenement } from '../models/event.model';
import { Participant } from '../models/participant.model';

@Injectable({ providedIn: 'root' })
export class InscriptionService {
  private baseUrl = 'http://localhost:8080/api/participants';
  private useMockData = false; 

  constructor(private http: HttpClient) {}
  subscribe(eventId: number): Observable<Participant> {
    return this.http.post<Participant>(`${this.baseUrl}/inscription/${eventId}`, null);
  }

  getMyEvents(): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.baseUrl}/mes-evenements`);
  }

  getParticipantsByEvent(eventId: number): Observable<Participant[]> {
    return this.http.get<Participant[]>(`${this.baseUrl}/evenement/${eventId}`);
  }

  desinscrireParticipant(eventId: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/desinscrire/${eventId}`, null);
  }

  removeParticipantFromEvent(eventId: number, participantId: number): Observable<any> {
    // Backend endpoint: DELETE /api/evenements/{evenementId}/participants/{participantId}
    return this.http.delete(`http://localhost:8080/api/evenements/${eventId}/participants/${participantId}`);
  }
}