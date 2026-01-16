import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { EventService, Category } from '../../services/event.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css'],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  isLoading = false;
  error = '';

  constructor(private eventService: EventService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('CategoryListComponent: ngOnInit called');
    this.loadCategories();
  }

  loadCategories(): void {
    console.log('CategoryListComponent: loadCategories called');
    this.isLoading = true;
    this.error = '';
    this.eventService.getAllCategories().subscribe({
      next: (data) => {
        console.log('CategoryListComponent: Categories loaded successfully', data);
        this.categories = data;
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (err) => {
        console.error('CategoryListComponent: Error loading categories', err);
        this.error = 'Impossible de charger les catégories. Veuillez réessayer.';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }
}
