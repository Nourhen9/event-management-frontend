import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ParticipantService, Participant } from '../../services/participant.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-participant-form',
  templateUrl: './participant-form.html',
  styleUrls: ['./participant-form.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class ParticipantFormComponent implements OnInit {
  participantForm!: FormGroup;
  isEditMode = false;
  participantId: number | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private participantService: ParticipantService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.participantId = +id;
      this.loadParticipant(this.participantId);
    }
  }

  loadParticipant(id: number): void {
    this.isLoading = true;
    this.participantService.getParticipantById(id).subscribe({
      next: (participant) => {
        this.participantForm.patchValue({
          nom: participant.nom,
          prenom: participant.prenom,
          email: participant.email
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.isLoading = false;
      }
    });
  }

  initForm(): void {
    this.participantForm = this.fb.group({
      nom: ['', [Validators.required]],
      prenom: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.participantForm.valid) {
      this.isLoading = true;
      const participantData: Participant = this.participantForm.value;

      if (this.isEditMode && this.participantId) {
        this.participantService.updateParticipant(this.participantId, participantData).subscribe({
          next: () => {
            this.successMessage = '✓ Participant modifié avec succès !';
            this.isLoading = false;
            setTimeout(() => this.router.navigate(['/participants']), 1500);
          },
          error: (error) => {
            this.errorMessage = 'Erreur lors de la modification';
            this.isLoading = false;
          }
        });
      }
    } else {
      this.errorMessage = 'Veuillez remplir tous les champs correctement';
    }
  }

  onCancel(): void {
    this.router.navigate(['/participants']);
  }
}
