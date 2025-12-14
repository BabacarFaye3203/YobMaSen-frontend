// login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth-service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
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
    private authService: AuthService
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  ngOnInit(): void {
    // Vérifier si l'utilisateur est déjà connecté
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }

    // Récupérer l'email sauvegardé si "Se souvenir de moi" était coché
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      this.loginForm.patchValue({
        email: savedEmail,
        remember: true
      });
    }
  }

  // Getter pour accéder facilement aux contrôles du formulaire
  get f() {
    return this.loginForm.controls;
  }

  // Basculer la visibilité du mot de passe
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Soumettre le formulaire
  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    // Arrêter si le formulaire est invalide
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;

    // Sauvegarder l'email si "Se souvenir de moi" est coché
    if (this.loginForm.value.remember) {
      localStorage.setItem('rememberedEmail', this.loginForm.value.email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }

    // Simuler l'appel API
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.login(this.loginForm.value.email, this.loginForm.value.password)
      //   .subscribe({
      //     next: () => {
      //       this.router.navigate(['/dashboard']);
      //     },
      //     error: (error) => {
      //       this.errorMessage = error.message || 'Erreur de connexion';
      //       this.loading = false;
      //     }
      //   });

      // Simulation de connexion réussie
      const mockUsers = [
        { email: 'admin@planium.com', password: 'admin123' },
        { email: 'demo@planium.com', password: 'demo123' }
      ];

      const user = mockUsers.find(u => 
        u.email === this.loginForm.value.email && 
        u.password === this.loginForm.value.password
      );

      if (user) {
        // Simuler la création d'un token
        const mockToken = 'mock-jwt-token-' + Date.now();
        this.authService.setToken(mockToken);
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Email ou mot de passe incorrect';
        this.loading = false;
      }
    }, 1500);
  }

  // Connexion avec Google
  loginWithGoogle(): void {
    this.loading = true;
    this.errorMessage = '';
    
    // Simuler l'authentification Google
    setTimeout(() => {
      console.log('Connexion Google en cours...');
      // En production, intégrez avec Firebase ou OAuth
      this.loading = false;
      this.errorMessage = 'Intégration Google à implémenter';
    }, 1000);
  }

  // Connexion avec Microsoft
  loginWithMicrosoft(): void {
    this.loading = true;
    this.errorMessage = '';
    
    // Simuler l'authentification Microsoft
    setTimeout(() => {
      console.log('Connexion Microsoft en cours...');
      // En production, intégrez avec Microsoft OAuth
      this.loading = false;
      this.errorMessage = 'Intégration Microsoft à implémenter';
    }, 1000);
  }
}