import { Component, OnInit, AfterViewInit } from '@angular/core';
import { EventService, Event } from '../../services/event.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-map-explorer',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule, RouterModule],
  templateUrl: './map-explorer.html',
  styleUrls: ['./map-explorer.css']
})
export class MapExplorerComponent implements OnInit, AfterViewInit {
  map: any;
  events: Event[] = [];
  filteredEvents: Event[] = [];
  markers: any[] = [];

  searchKeyword: string = '';
  loading: boolean = false;

  constructor(
    private eventService: EventService
  ) {}

  ngOnInit() {
    this.loadEvents();
  }

  ngAfterViewInit() {
    this.initMap();
  }

  initMap() {
    this.map = L.map('map').setView([33.5731, -7.5898], 6);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
  }

  loadEvents() {
    this.eventService.getEvents().subscribe({
      next: (data: Event[]) => {
        this.events = data;
        this.filteredEvents = data;
        this.addMarkersToMap();
      },
      error: (err: any) => {
        console.error('Erreur:', err);
      }
    });
  }

  searchEvents() {
    // Implementation for search
  }

  addMarkersToMap() {
    // Clear existing markers
    this.markers.forEach(marker => this.map.removeLayer(marker));
    this.markers = [];

    // Add new markers
    this.filteredEvents.forEach(event => {
      // Ici, vous devrez géocoder les adresses ou avoir des coordonnées
      // Pour l'exemple, coordonnées aléatoires au Maroc
      const lat = 33.5731 + (Math.random() - 0.5) * 5;
      const lng = -7.5898 + (Math.random() - 0.5) * 10;

      const marker = L.marker([lat, lng]).addTo(this.map);
      marker.bindPopup(`
        <b>${event.titre}</b><br>
        ${event.lieu}<br>
        Capacité maximale: ${event.capaciteMax}
      `);
      
      this.markers.push(marker);
    });
  }
}
