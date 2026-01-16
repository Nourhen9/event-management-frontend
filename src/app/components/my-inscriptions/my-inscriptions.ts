import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { InscriptionService } from '../../services/inscription.service';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { Evenement } from '../../models/event.model';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-my-inscriptions',
  templateUrl: './my-inscriptions.html',
  styleUrl: './my-inscriptions.css',
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe],
  changeDetection: ChangeDetectionStrategy.Default
})
export class MyInscriptionsComponent implements OnInit {
  evenements: Evenement[] = [];
  isLoading = false;

  constructor(
    private inscriptionService: InscriptionService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ){}

  ngOnInit(): void {
    console.log('MyInscriptionsComponent: ngOnInit called');
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadMyEvents();
  }

  loadMyEvents(): void {
    console.log('MyInscriptionsComponent: loadMyEvents called');
    this.isLoading = true;
    this.inscriptionService.getMyEvents().subscribe({
      next: (data: Evenement[]) => {
        console.log('MyInscriptionsComponent: Events loaded successfully', data);
        this.evenements = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error: HttpErrorResponse) => {
        console.error('MyInscriptionsComponent: Error loading events', error);
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  cancelInscription(eventId: number): void {
    if (confirm('Êtes-vous sûr de vouloir annuler cette inscription ?')) {
      this.inscriptionService.desinscrireParticipant(eventId).subscribe({
        next: () => {
          alert('✓ Inscription annulée');
          this.loadMyEvents();
        },
        error: (error: HttpErrorResponse) => {
          alert('✗ Erreur lors de l\'annulation');
        }
      });
    }
  }

  goToEvents(): void {
    this.router.navigate(['/']);
  }
}

