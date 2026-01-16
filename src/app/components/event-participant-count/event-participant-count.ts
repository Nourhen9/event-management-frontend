import { Component, OnInit, Input } from '@angular/core';
import { ParticipantService } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-participant-count',
  templateUrl: './event-participant-count.html',
  styleUrls: ['./event-participant-count.css'],
  standalone: true,
  imports: [CommonModule]
})
export class EventParticipantCountComponent implements OnInit {
  @Input() eventId!: number;
  participantCount: number | null = null;
  isLoading = false;
  error = '';

  constructor(private participantService: ParticipantService) {}

  ngOnInit(): void {
    if (this.eventId) {
      this.loadParticipantCount();
    }
  }

  loadParticipantCount(): void {
    this.isLoading = true;
    this.error = '';
    this.participantService.getParticipantCount(this.eventId).subscribe({
      next: (count) => {
        this.participantCount = count;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger le nombre de participants. Veuillez réessayer.';
        this.isLoading = false;
      }
    });
  }
}
