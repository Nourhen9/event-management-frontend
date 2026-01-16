import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ParticipantService, Participant } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-participant-list',
  templateUrl: './participant-list.html',
  styleUrls: ['./participant-list.css'],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class ParticipantListComponent implements OnInit {
  participants: Participant[] = [];
  isLoading = false;
  error = '';

  constructor(private participantService: ParticipantService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('ParticipantListComponent: ngOnInit called');
    this.loadParticipants();
  }

  loadParticipants(): void {
    console.log('ParticipantListComponent: loadParticipants called');
    this.isLoading = true;
    this.error = '';
    this.participantService.getAllParticipants().subscribe({
      next: (data) => {
        console.log('ParticipantListComponent: Participants loaded successfully', data);
        this.participants = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => {
        console.error('ParticipantListComponent: Error loading participants', err);
        this.error = 'Impossible de charger les participants. Veuillez réessayer.';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  deleteParticipant(id: number): void {
    this.isLoading = true;
    this.participantService.deleteParticipant(id).subscribe({
      next: () => {
        this.loadParticipants();
      },
      error: (err) => {
        console.error('ParticipantListComponent: Error deleting participant', err);
        this.error = 'Impossible de supprimer le participant. Veuillez réessayer.';
        this.isLoading = false;
      }
    });
  }
}
