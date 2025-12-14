// register.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './demande-demo.html',
  styleUrls: ['./demande-demo.css']
})
export class DemandeDemo implements OnInit {
  // Variables d'état
  currentStep = 1;
  stepOneForm: FormGroup;
  stepTwoForm: FormGroup;
  stepOneSubmitted = false;
  loading = false;
  showPassword = false;
  errorMessage = '';
  
  // Données de l'utilisateur
  userEmail = '';
  userName = '';
  confirmationUuid = '';

  // Discovery methods
  discoveryMethods = [
    { value: 'GOOGLE_SEARCH', label: 'Recherche Google' },
    { value: 'SOCIAL_MEDIA', label: 'Réseaux sociaux' },
    { value: 'RECOMMENDATION', label: 'Recommandation' },
    { value: 'BLOG_ARTICLE', label: 'Article de blog' },
    { value: 'OTHER', label: 'Autre' }
  ];

  // Countries
  countries = [
    { code: 'FR', name: 'France' },
    { code: 'BE', name: 'Belgique' },
    { code: 'CH', name: 'Suisse' },
    { code: 'CA', name: 'Canada' },
    { code: 'OTHER', name: 'Autre' }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    // Formulaire Étape 1
    this.stepOneForm = this.formBuilder.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/)
      ]],
      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/)
      ]],
      discoveryMethod: ['', [Validators.required]],
      familyName: [''],
      ice: [''],
      // Adresse
      street: ['', [Validators.required]],
      postalCode: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{5}$/)
      ]],
      city: ['', [Validators.required]],
      country: ['', [Validators.required]],
      terms: [false, [Validators.requiredTrue]]
    });

    // Formulaire Étape 2
    this.stepTwoForm = this.formBuilder.group({
      uuid: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Vérifier si l'utilisateur est déjà connecté
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  // Getters pour les contrôles des formulaires
  get f1() {
    return this.stepOneForm.controls;
  }

  get f2() {
    return this.stepTwoForm.controls;
  }

  // Basculer la visibilité du mot de passe
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Soumettre l'étape 1
  onStepOneSubmit(): void {
    this.stepOneSubmitted = true;
    this.errorMessage = '';

    // Arrêter si le formulaire est invalide
    if (this.stepOneForm.invalid) {
      // Faire défiler jusqu'au premier champ en erreur
      const firstError = Object.keys(this.f1).find(key => this.f1[key].errors);
      if (firstError) {
        const element = document.getElementById(firstError);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    this.loading = true;

    // Préparer les données pour l'API
    const formData = this.stepOneForm.value;
    const signupData = {
      firstname: formData.firstname,
      lastname: formData.lastname,
      phoneNumber: formData.phoneNumber,
      discoveryMethod: formData.discoveryMethod,
      familyName: formData.familyName,
      ice: formData.ice,
      email: formData.email,
      password: formData.password,
      address: {
        street: formData.street,
        postalCode: formData.postalCode,
        city: formData.city,
        country: formData.country
      }
    };

    // Simuler l'appel API pour l'étape 1
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.registerStepOne(signupData).subscribe({
      //   next: (response) => {
      //     this.confirmationUuid = response.uuid;
      //     this.userEmail = signupData.email;
      //     this.userName = `${signupData.firstname} ${signupData.lastname}`;
      //     this.currentStep = 2;
      //     this.loading = false;
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Erreur lors de l\'inscription';
      //     this.loading = false;
      //   }
      // });

      // Simulation de succès
      this.confirmationUuid = this.generateUuid();
      this.userEmail = signupData.email;
      this.userName = `${signupData.firstname} ${signupData.lastname}`;
      this.currentStep = 2;
      this.loading = false;

      // Simuler l'envoi d'email de confirmation
      console.log('Email de confirmation envoyé à:', this.userEmail);
      console.log('UUID de confirmation:', this.confirmationUuid);
    }, 2000);
  }

  // Renvoyer l'email de confirmation
  resendConfirmationEmail(): void {
    this.loading = true;
    
    setTimeout(() => {
      // Simulation d'envoi d'email
      console.log('Email de confirmation renvoyé à:', this.userEmail);
      
      // Afficher un message de succès
      this.errorMessage = '';
      alert('Email de confirmation renvoyé avec succès !');
      this.loading = false;
    }, 1000);
  }

  // Changer d'email
  changeEmail(): void {
    this.currentStep = 1;
    this.stepOneSubmitted = false;
    
    // Pré-remplir l'email actuel
    this.f1['email'].setValue(this.userEmail);
  }

  // Retour à l'étape 1
  goToStepOne(): void {
    this.currentStep = 1;
  }

  // Soumettre l'étape 2 (confirmation)
  confirmRegistration(): void {
    // En production, vous pourriez avoir un champ pour entrer un code de confirmation
    // ou simplement attendre que l'utilisateur clique sur le lien dans l'email
    
    const confirmationData = {
      uuid: this.confirmationUuid
    };

    // Simuler la confirmation
    this.loading = true;
    
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.registerStepTwo(confirmationData).subscribe({
      //   next: () => {
      //     this.router.navigate(['/dashboard']);
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Erreur lors de la confirmation';
      //     this.loading = false;
      //   }
      // });

      // Simulation de succès
      const mockToken = 'mock-jwt-token-' + Date.now();
      this.authService.setToken(mockToken);
      this.router.navigate(['/dashboard']);
    }, 1500);
  }

  // Générer un UUID de simulation
  private generateUuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  // Formater le numéro de téléphone
  formatPhoneNumber(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    
    if (value.length > 2) {
      value = value.replace(/^(\d{2})/, '+$1 ');
    }
    if (value.length > 6) {
      value = value.replace(/^(\+\d{2}\s)(\d{3})/, '$1$2 ');
    }
    if (value.length > 9) {
      value = value.replace(/^(\+\d{2}\s\d{3}\s)(\d{3})/, '$1$2 ');
    }
    
    this.f1['phoneNumber'].setValue(value, { emitEvent: false });
  }

  // Formater le code postal
  formatPostalCode(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    
    if (value.length > 5) {
      value = value.substring(0, 5);
    }
    
    this.f1['postalCode'].setValue(value, { emitEvent: false });
  }
}