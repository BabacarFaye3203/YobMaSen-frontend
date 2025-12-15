// login.component.ts - VERSION DEBUG
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth-service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  loginForm: FormGroup;
  submitted = false;
  loading = false;
  showPassword = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private http: HttpClient // Ajouté pour debug
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]], 
      password: ['', [Validators.required, Validators.minLength(6)]], 
      remember: [false]
    });
  }

  ngOnInit(): void {
    console.log('🔧 Component login initialisé');
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // **MÉTHODE TEST DIRECTE AVEC HTTP CLIENT**
  testDirectLogin(): void {
    console.log(' Test direct de connexion...');
    
    const loginData = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    };
    
    // Appel DIRECT sans le service
    this.http.post('http://localhost:8080/api/v1/auth/login', loginData)
      .subscribe({
        next: (response) => {
          console.log('✅ Test réussi! Réponse:', response);
          alert('Connexion réussie! Vérifiez la console.');
        },
        error: (error) => {
          console.error('❌ Test échoué:', error);
          alert('Échec: ' + (error.error?.message || error.message));
        }
      });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      console.log('❌ Formulaire invalide');
      return;
    }

    this.loading = true;
    console.log('🔄 Début de la connexion...');

    // **TEST : Affichez ce qui va être envoyé**
    console.log(' Données à envoyer:', this.loginForm.value);
    console.log(' URL cible:', 'http://localhost:8080/api/v1/auth/login');

    // Essayez d'abord avec le service
    this.authService.login(this.loginForm.value.email, this.loginForm.value.password)
      .subscribe({
        next: (response) => {
          console.log(' Succès via AuthService:', response);
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error(' Erreur via AuthService:', error);
          console.error('Détails:', error.status, error.message);
          this.loading = false;
          this.errorMessage = error.message || 'Erreur inconnue';
          
          // Si échec, essayez la méthode directe
          setTimeout(() => {
            this.testDirectLogin();
          }, 1000);
        }
      });
  }
}