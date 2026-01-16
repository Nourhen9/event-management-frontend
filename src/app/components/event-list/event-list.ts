import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { EventService, Event } from '../../services/event.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.Default // Explicitly set to Default
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  isLoading = false;
  error = ''; 

  constructor(private eventService: EventService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('EventListComponent: ngOnInit called');
    this.loadEvents();
  }

  loadEvents(): void {
    console.log('EventListComponent: loadEvents called');
    this.isLoading = true;
    this.error = '';
    this.eventService.getEvents().subscribe({
      next: (data) => {
        console.log('EventListComponent: Events loaded successfully', data);
        this.events = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => {
        console.error('EventListComponent: Error loading events', err);
        this.error = 'Impossible de charger les événements. Veuillez réessayer.';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }
}
