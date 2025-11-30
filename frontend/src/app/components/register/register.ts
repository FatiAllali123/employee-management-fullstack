import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    username: '',
    password: '',
    role: 'ROLE_ADMIN' // ✅ ADMIN par défaut
  };
  confirmPassword: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  onSubmit(): void {
    // Vérifier que les mots de passe correspondent
    if (this.registerData.password !== this.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      return;
    }
    this.errorMessage = '';
    this.isLoading = true;
    this.authService.register(this.registerData).subscribe({
      next: (response) => {
        console.log('Inscription réussie', response);
        // ✅ Rediriger vers la liste des employés (mes employés)
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Erreur d\'inscription', error);
        this.isLoading = false;
        if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else if (error.status === 409) {
          this.errorMessage = 'Ce nom d\'utilisateur existe déjà';
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }
  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
