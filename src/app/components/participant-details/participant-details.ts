import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ParticipantService, Participant } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-participant-details',
  templateUrl: './participant-details.html',
  styleUrls: ['./participant-details.css'],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class ParticipantDetailsComponent implements OnInit {
  participant: Participant | null = null;
  isLoading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private participantService: ParticipantService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('ParticipantDetailsComponent: ngOnInit called');
    const participantId = this.route.snapshot.paramMap.get('id');
    if (participantId) {
      this.loadParticipant(+participantId);
    }
  }

  loadParticipant(participantId: number): void {
    console.log('ParticipantDetailsComponent: loadParticipant called for ID', participantId);
    this.isLoading = true;
    this.participantService.getParticipantById(participantId).subscribe({
      next: (data) => {
        console.log('ParticipantDetailsComponent: Participant loaded successfully', data);
        this.participant = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => {
        console.error('ParticipantDetailsComponent: Error loading participant', err);
        this.error = 'Impossible de charger le participant. Veuillez réessayer.';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }
}
