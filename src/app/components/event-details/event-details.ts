import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EventService, Event } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';
import { ParticipantService } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-details',
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class EventDetailsComponent implements OnInit {
  event: Event | null = null;
  isLoading = false;
  isLoggedIn = false;
  isParticipant = false;
  isOrganizer = false; // New property
  isEventCreator = false; // New property
  currentUserId: number | undefined; // New property

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private authService: AuthService,
    private participantService: ParticipantService,
    private cdr: ChangeDetectorRef
  ){}

  ngOnInit(): void {
    console.log('EventDetailsComponent: ngOnInit called');
    this.isLoggedIn = this.authService.isLoggedIn();
    
    if (this.isLoggedIn) {
      const user = this.authService.getUserFromToken();
      console.log('EventDetailsComponent: User from token:', user); // Debug log
      this.currentUserId = user?.id; // Get current user ID
      const role = user?.authorities?.[0]?.authority || '';
      console.log('EventDetailsComponent: Extracted role:', role); // Debug log
      this.isParticipant = role.includes('PARTICIPANT');
      this.isOrganizer = role.includes('ORGANISATEUR'); // Check if user is organizer
      console.log('EventDetailsComponent: isOrganizer:', this.isOrganizer); // Debug log
    }

    const eventId = this.route.snapshot.paramMap.get('id');
    if (eventId) {
      this.loadEvent(+eventId);
    }
  }

  loadEvent(eventId: number): void {
    console.log('EventDetailsComponent: loadEvent called for ID', eventId);
    this.isLoading = true;
    this.eventService.getEvent(eventId).subscribe({
      next: (data) => {
        console.log('EventDetailsComponent: Event loaded successfully', data);
        this.event = data;
       // Vérifie si l'utilisateur connecté est bien l'organisateur de l'événement
if (this.isOrganizer && Number(this.event?.organisateur?.id) === this.currentUserId) {
  this.isEventCreator = true;
} else {
  this.isEventCreator = false;
}
        // Original logic (commented out)
        // if (this.isOrganizer && this.event?.organisateur?.id === this.currentUserId) {
        //   this.isEventCreator = true;
        // }
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error: any) => {
        console.error('EventDetailsComponent: Error loading event', error);
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  onInscrire(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.event && this.event.id) {
      this.participantService.registerToEvent(this.event.id).subscribe({
        next: () => {
          alert('✓ Inscription réussie !');
          this.loadEvent(this.event!.id!);
        },
        error: (error: any) => {
          console.error('Erreur inscription:', error);
          const errorMsg = error.error?.message || error.error || error.statusText || 'Erreur lors de l\'inscription';
          alert('✗ ' + errorMsg);
        }
      });
    }
  }

  // New methods for organizer actions
  onEditEvent(): void {
    if (this.event?.id) {
      this.router.navigate(['/event', this.event.id, 'edit']);
    }
  }

  onDeleteEvent(): void {
    if (this.event?.id && confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.eventService.deleteEvent(this.event.id).subscribe({
        next: () => {
          alert('✓ Événement supprimé avec succès');
          this.router.navigate(['/my-events']); // Navigate back to my events list
        },
        error: (error: any) => {
          alert('✗ ' + (error.error || 'Erreur lors de la suppression de l\'événement'));
        }
      });
    }
  }

  onViewParticipants(): void {
    if (this.event?.id) {
      this.router.navigate(['/event', this.event.id, 'participants']);
    }
  }
}

