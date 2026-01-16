import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Participant } from '../../models/participant.model';
import { InscriptionService } from '../../services/inscription.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-event-participants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-participants.html',
  styleUrls: ['./event-participants.css'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class EventParticipantsComponent implements OnInit {
  eventId!: number;
  participants: Participant[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private inscriptionService: InscriptionService,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('EventParticipantsComponent: ngOnInit called');
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.loadParticipants();
  }

  loadParticipants(): void {
    console.log('EventParticipantsComponent: loadParticipants called for event ID', this.eventId);
    this.loading = true;
    this.inscriptionService.getParticipantsByEvent(this.eventId).subscribe({
      next: (data) => {
        console.log('EventParticipantsComponent: Participants loaded successfully', data);
        this.participants = data;
        this.loading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => {
        console.error('EventParticipantsComponent: Error loading participants', err);
        this.loading = false;
        this.snackBar.open('Erreur lors du chargement des participants.', 'Fermer');
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  onRemoveParticipant(participantId: number): void {
    if (confirm('Êtes-vous sûr de vouloir retirer ce participant de l\'événement ?')) {
      this.inscriptionService.removeParticipantFromEvent(this.eventId, participantId).subscribe({
        next: () => {
          this.snackBar.open('Participant retiré avec succès.', 'Fermer', { duration: 3000 });
          this.loadParticipants(); // Reload the list
        },
        error: (err) => {
          console.error('EventParticipantsComponent: Error removing participant', err);
          this.snackBar.open('Erreur lors du retrait du participant.', 'Fermer');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/my-events']);
  }
}
