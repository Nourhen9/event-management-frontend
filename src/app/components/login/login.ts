import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { username, password } = this.loginForm.value;

      this.authService.login(username, password).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.snackBar.open('Connexion réussie !', 'OK', { duration: 2000 });
          const user = this.authService.getUserFromToken();
          if (user && user.role) { // Check if user and role exist
            const role = user.role;
            if (role === 'ROLE_ORGANISATEUR') {
              this.router.navigate(['/organizer-dashboard']);
            } else if (role === 'ROLE_PARTICIPANT') {
              this.router.navigate(['/my-inscriptions']); // Or a specific participant dashboard
            } else {
              this.router.navigate(['/events']); // Default for other roles
            }
            } else {
            this.router.navigate(['/events']); // Fallback if role not found
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Email ou mot de passe incorrect';
          this.snackBar.open('Échec de la connexion : ' + (error.error?.message || 'Vérifiez vos identifiants'), 'Fermer', {
            duration: 4000
          });
          console.error('Erreur de connexion:', error);
        }
      });
    } else {
      this.errorMessage = 'Veuillez remplir tous les champs';
    }
  }
}
