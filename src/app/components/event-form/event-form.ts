import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService, Event, Category } from '../../services/event.service'; // Import Category
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.Default
})
export class EventFormComponent implements OnInit {
  eventForm!: FormGroup;
  isEditMode = false;
  isEdit = false;
  eventId: number | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  categories: Category[] = []; // Added categories property

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef // Injected ChangeDetectorRef
  ){}

  ngOnInit(): void {
    console.log('EventFormComponent: ngOnInit called');
    this.initForm();
    this.loadCategories(); // Load categories on init

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.isEdit = true;
      this.eventId = +id;
      this.loadEvent(this.eventId);
    }
  }

  loadCategories(): void {
    this.eventService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('EventFormComponent: Error loading categories', error);
        this.errorMessage = 'Impossible de charger les catégories.';
        this.cdr.detectChanges();
      }
    });
  }

  loadEvent(id: number): void {
    console.log('EventFormComponent: loadEvent called for ID', id);
    this.isLoading = true;
    this.eventService.getEvent(id).subscribe({
      next: (event) => {
        console.log('EventFormComponent: Event loaded successfully', event);
        this.eventForm.patchValue({
          titre: event.titre,
          description: event.description,
          dateDebut: event.dateDebut,
          dateFin: event.dateFin,
          lieu: event.lieu,
          capaciteMax: event.capaciteMax,
          categoryId: event.category ? event.category.id : null // Patch categoryId
        });
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      error: (error) => {
        console.error('EventFormComponent: Error loading event', error);
        this.isLoading = false;
        this.errorMessage = 'Impossible de charger l\'événement pour modification.';
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  initForm(): void {
    this.eventForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      dateDebut: ['', [Validators.required]],
      dateFin: ['', [Validators.required]],
      lieu: ['', [Validators.required]],
      capaciteMax: [50, [Validators.required, Validators.min(1)]],
      categoryId: [null] // Added categoryId form control
    });
  }

  onSubmit(): void {
    this.errorMessage = ''; // Clear previous errors
    this.successMessage = ''; // Clear previous success messages

    if (this.eventForm.valid) {
      console.log('EventFormComponent: Form submitted, isValid:', this.eventForm.valid);
      this.isLoading = true;
      const formValue = this.eventForm.value;
      const { categoryId, ...restFormValue } = formValue;
      const eventData: Event = {
        ...restFormValue,
        category: categoryId ? { id: categoryId } : null // Format category for backend
      };

      if (this.isEditMode && this.eventId) {
        console.log('EventFormComponent: Updating event', this.eventId, eventData);
        this.eventService.updateEvent(this.eventId, eventData).subscribe({
          next: () => {
            console.log('EventFormComponent: Event updated successfully');
            this.successMessage = '✓ Événement modifié avec succès !';
            this.isLoading = false;
            this.cdr.detectChanges(); // Force change detection
            setTimeout(() => this.router.navigate(['/my-events']), 1500);
          },
          error: (error) => {
            console.error('EventFormComponent: Error updating event', error);
            this.errorMessage = 'Erreur lors de la modification';
            this.isLoading = false;
            this.cdr.detectChanges(); // Force change detection
          }
        });
      } else {
        console.log('EventFormComponent: Creating new event', eventData);
        this.eventService.createEvent(eventData).subscribe({
          next: () => {
            console.log('EventFormComponent: Event created successfully');
            this.successMessage = '✓ Événement créé avec succès !';
            this.isLoading = false;
            this.cdr.detectChanges(); // Force change detection
            setTimeout(() => this.router.navigate(['/my-events']), 1500);
          },
          error: (error) => {
            console.error('EventFormComponent: Error creating event', error);
            this.errorMessage = 'Erreur lors de la création';
            this.isLoading = false;
            this.cdr.detectChanges(); // Force change detection
          }
        });
      }
    }
    else {
      console.warn('EventFormComponent: Form is invalid');
      this.errorMessage = 'Veuillez remplir tous les champs correctement';
      this.cdr.detectChanges(); // Force change detection for error message
    }
  }

  onCancel(): void {
    this.router.navigate(['/my-events']);
  }
}
