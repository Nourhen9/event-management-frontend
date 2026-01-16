import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EventService, Event } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CategoryService, Category } from '../../services/category.service'; // Import CategoryService and Category
import { ParticipantService } from '../../services/participant.service'; // Import ParticipantService

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,DatePipe, RouterModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class HomeComponent implements OnInit {
  events: Event[] = [];
  allEvents: Event[] = [];
  isLoading = false;
  searchKeyword = '';
  errorMessage: string = '';
  registeredEventIds: Set<number> = new Set(); // Store IDs of events the participant is registered for
  isParticipant = false; // New property to check if current user is a participant

  constructor(
    private eventService: EventService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef, // Injected ChangeDetectorRef
    private categoryService: CategoryService, // Inject CategoryService
    private participantService: ParticipantService // Inject ParticipantService
  ){}

  ngOnInit(): void {
    console.log('HomeComponent: ngOnInit called');
    this.loadEvents();
    
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getUserFromToken();
      const role = user?.authorities?.[0]?.authority || '';
      this.isParticipant = role.includes('PARTICIPANT');
      if (this.isParticipant) {
        this.loadRegisteredEvents();
      }
    }
  }

  loadRegisteredEvents(): void {
    this.participantService.getMesEvenements().subscribe({
      next: (data: Event[]) => {
        this.registeredEventIds = new Set(data.map(event => event.id!));
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        console.error('HomeComponent: Error loading registered events', err);
      }
    });
  }

  isRegistered(eventId: number): boolean {
    return this.registeredEventIds.has(eventId);
  }

  loadEvents(): void {
    this.isLoading = true;
    this.errorMessage = ''; // Clear previous errors
    
    console.log('HomeComponent: Loading events...');
    this.eventService.getAllEvents().subscribe({
      next: (data) => {
        console.log('HomeComponent: Events loaded successfully', data);
        this.events = data;
        this.allEvents = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error) => {
        console.error('HomeComponent: Error loading events', error);
        this.errorMessage = 'Impossible de charger les événements';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  registerToEvent(eventId: number): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    console.log('HomeComponent: Registering to event:', eventId);
    this.participantService.registerToEvent(eventId).subscribe({
      next: () => {
        alert('✓ Inscription réussie !');
        this.loadEvents();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur inscription:', error);
        const errorMsg = error.error?.message || error.error || error.statusText || 'Erreur lors de l\'inscription';
        alert('✗ ' + errorMsg);
      }
    });
  }

   onSearch(): void {
    if (!this.searchKeyword || this.searchKeyword.trim() === '') {
      this.events = this.allEvents;
      return;
    }

    const keyword = this.searchKeyword.toLowerCase().trim();
    this.events = this.allEvents.filter(event =>
      event.titre?.toLowerCase().includes(keyword) ||
      event.description?.toLowerCase().includes(keyword) ||
      event.lieu?.toLowerCase().includes(keyword)
    );
  }
   goToInscription(): void {
    // Rediriger vers la page d'inscription participant
    this.router.navigate(['/register-participant']);
  }
}
