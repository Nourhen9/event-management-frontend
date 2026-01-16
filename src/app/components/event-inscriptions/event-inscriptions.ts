import { Component, OnInit, Input } from '@angular/core';
import { ParticipantService, Participant } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-inscriptions',
  templateUrl: './event-inscriptions.html',
  styleUrls: ['./event-inscriptions.css'],
  standalone: true,
  imports: [CommonModule]
})
export class EventInscriptionsComponent implements OnInit {
  @Input() eventId!: number;
  participants: Participant[] = [];
  isLoading = false;
  error = '';

  constructor(private participantService: ParticipantService) {}

  ngOnInit(): void {
    if (this.eventId) {
      this.loadParticipants();
    }
  }

  loadParticipants(): void {
    this.isLoading = true;
    this.error = '';
    this.participantService.getParticipantsByEvent(this.eventId).subscribe({
      next: (data) => {
        this.participants = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger les participants. Veuillez réessayer.';
        this.isLoading = false;
      }
    });
  }
}
