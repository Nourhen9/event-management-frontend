import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Category {
  id: number;
  nom: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/api/categories`;

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<Category[]> {
    const staticCategories: Category[] = [
      { id: 1, nom: 'Musique', description: 'Concerts, festivals et concerts locaux' },
      { id: 2, nom: 'Sport', description: 'Compétitions et rencontres sportives' },
      { id: 3, nom: 'Conférence', description: 'Conférences, séminaires et ateliers' },
      { id: 4, nom: 'Art & Culture', description: 'Expositions, théâtre et arts' }
    ];

    return this.http.get<Category[]>(this.apiUrl).pipe(
      catchError(err => {
        console.warn('CategoryService: failed to load categories, using static list', err);
        return of(staticCategories);
      })
    );
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/${id}`);
  }
}
