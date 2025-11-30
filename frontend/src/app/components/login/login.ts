import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/user.model';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginData: LoginRequest = {
    username: '',
    password: ''
  };
  errorMessage: string = '';
  isLoading: boolean = false;
  returnUrl: string = '/employees';
  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Récupérer l'URL de retour des query params
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/employees';
  }
  onSubmit(): void {
    this.errorMessage = '';
    this.isLoading = true;
    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        console.log('Login réussi', response);
        // Rediriger vers la page demandée ou vers /employees
        this.router.navigate([this.returnUrl]);
      },
      error: (error) => {
        console.error('Erreur de connexion', error);
        this.isLoading = false;
        if (error.status === 401 || error.status === 403) {
          this.errorMessage = 'Nom d utilisateur ou mot de passe incorrect';
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }
  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
