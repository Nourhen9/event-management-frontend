import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { EventService, Event } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Import FormsModule

@Component({
  selector: 'app-my-events',
  templateUrl: './my-events.html',
  styleUrl: './my-events.css',
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe, FormsModule], // Add FormsModule
  changeDetection: ChangeDetectionStrategy.Default
})
export class MyEventsComponent implements OnInit {
  events: Event[] = [];
  isLoading = false;
  username: string | undefined;
  showCreateEventForm = false; // New property
  
  newEvent: any = { // New property
    titre: '',
    description: '',
    lieu: '',
    dateDebut: '',
    dateFin: '',
    capaciteMax: 0
  };
error: any;

  constructor(
    private eventService: EventService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('MyEventsComponent: ngOnInit called');
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const user = this.authService.getUserFromToken();
    this.username = user?.username;
    if (this.username) {
      this.loadMyEvents(this.username);
    }
  }

  createEvent() { // New method
    const eventData = {
      ...this.newEvent
    };

    this.eventService.createEvent(eventData).subscribe({
      next: () => {
        this.showCreateEventForm = false;
        this.resetForm();
        console.log('MyEventsComponent: username before loading events', this.username);
        if (this.username) {
          this.loadMyEvents(this.username);
        }
        console.log('Événement créé avec succès');
      },
      error: (err: HttpErrorResponse) => {
        console.error('Erreur:', err);
        console.error('Erreur lors de la création');
      }
    });
  }

  resetForm() { // New method
    this.newEvent = {
      titre: '',
      description: '',
      lieu: '',
      dateDebut: '',
      dateFin: '',
      capaciteMax: 0
    };
  }

  loadMyEvents(username: string): void {
    console.log('MyEventsComponent: loadMyEvents called');
    this.isLoading = true;
    this.eventService.getEventsByOrganizerUsername(username).subscribe({
      next: (data: Event[]) => {
        console.log('MyEventsComponent: Events loaded successfully', data);
        this.events = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error: HttpErrorResponse) => {
        console.error('MyEventsComponent: Error loading events', error);
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  onEdit(eventId: number): void {
    this.router.navigate(['/event', eventId, 'edit']);
  }

  onDelete(eventId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.eventService.deleteEvent(eventId).subscribe({
        next: () => {
          console.log('✓ Événement annulé');
          if (this.username) {
            this.loadMyEvents(this.username);
          }
        },
        error: (error: HttpErrorResponse) => {
          console.error('✗ Erreur lors de la suppression de l\'événement', error);
        }
      });
    }
  }

  onViewParticipants(eventId: number): void {
    this.router.navigate(['/event', eventId, 'participants']);
  }
}
