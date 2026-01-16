import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EventService, Event } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-organizer-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule, RouterModule],
  templateUrl: './organizer-dashboard.html',
  styleUrls: ['./organizer-dashboard.css'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class OrganizerDashboardComponent implements OnInit {
  myEvents: any[] = [];
  username: string | undefined;
  isLoading = false; // Added isLoading flag
  showCreateEventForm = false;

  newEvent: any = {
    titre: '',
    description: '',
    lieu: '',
    dateDebut: '',
    dateFin: '',
    capaciteMax: 0
  };
  
  constructor(
    private eventService: EventService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef // Injected ChangeDetectorRef
  ) {}

  ngOnInit() {
    console.log('OrganizerDashboardComponent: ngOnInit called');
    const user = this.authService.getUserFromToken();
    console.log('OrganizerDashboardComponent: User from token', user);
    this.username = user?.username;
    console.log('OrganizerDashboardComponent: username from token', this.username);
    if (this.username) { // Only load if username is available
      this.loadMyEvents(this.username);
    }
  }

  createEvent() {
    const eventData = {
      ...this.newEvent
    };

    this.eventService.createEvent(eventData).subscribe({
      next: () => {
        console.log('Événement créé avec succès');
        this.showCreateEventForm = false;
        this.resetForm();
        console.log('OrganizerDashboardComponent: username before loading events', this.username);
        if (this.username) {
          this.loadMyEvents(this.username);
        }
      },
      error: (err: HttpErrorResponse) => {
        console.error('OrganizerDashboardComponent: Error creating event', err);
        console.error('Erreur lors de la création');
      }
    });
  }

  resetForm() {
    this.newEvent = {
      titre: '',
      description: '',
      lieu: '',
      dateDebut: '',
      dateFin: '',
      capaciteMax: 0
    };
  }

  loadMyEvents(username: string) {
    console.log('OrganizerDashboardComponent: loadMyEvents called for username:', username);
    this.isLoading = true; // Set isLoading to true
    this.eventService.getEventsByOrganizerUsername(username).subscribe({ // Use getEventsByOrganizerUsername
      next: (data: Event[]) => {
        console.log('OrganizerDashboardComponent: Events loaded successfully', data);
        this.myEvents = data; // No need to filter here
        this.isLoading = false; // Set isLoading to false
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err: HttpErrorResponse) => {
        console.error('OrganizerDashboardComponent: Error loading events', err);
        this.isLoading = false; // Set isLoading to false
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  deleteEvent(eventId: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.eventService.deleteEvent(eventId).subscribe({
        next: () => {
          console.log('Événement supprimé avec succès');
          if (this.username) {
            this.loadMyEvents(this.username);
          }
        },
        error: (err: HttpErrorResponse) => {
          console.error('Erreur lors de la suppression:', err);
        }
      });
    }
  }
}
