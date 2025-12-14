// forgot-password.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Subscription, interval, timer } from 'rxjs';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css']
})
export class ForgotPassword implements OnInit, OnDestroy {
  // Formulaires
  emailForm!: FormGroup;
  codeForm!: FormGroup;
  passwordForm!: FormGroup;
  
  // États des formulaires
  emailSubmitted = false;
  codeSubmitted = false;
  passwordSubmitted = false;
  
  // Variables d'état
  currentStep = 1;
  loading = false;
  errorMessage = '';
  
  // Variables pour l'email
  userEmail = '';
  
  // Variables pour le code
  showNewPassword = false;
  showConfirmPassword = false;
  countdown = 300; // 5 minutes en secondes
  resendCooldown = 0; // Cooldown pour renvoyer le code
  
  // Variables pour la force du mot de passe
  passwordStrength = 0;
  hasMinLength = false;
  hasUpperCase = false;
  hasLowerCase = false;
  hasNumber = false;
  hasSpecialChar = false;
  
  // Souscriptions
  private countdownSubscription?: Subscription;
  private cooldownSubscription?: Subscription;
  
  // Code de test (en développement)
  private testCode = '123456';
  
  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.startCountdown();
  }

  ngOnDestroy(): void {
    this.stopCountdown();
    if (this.cooldownSubscription) {
      this.cooldownSubscription.unsubscribe();
    }
  }

  // Initialiser les formulaires
  initForms(): void {
    // Formulaire email
    this.emailForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]]
    });

    // Formulaire code
    this.codeForm = this.formBuilder.group({
      digit0: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      digit1: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      digit2: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      digit3: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      digit4: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      digit5: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]]
    });

    // Formulaire mot de passe
    this.passwordForm = this.formBuilder.group({
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  // Getter pour les contrôles
  get fEmail() {
    return this.emailForm.controls;
  }

  get fPassword() {
    return this.passwordForm.controls;
  }

  // Validateur pour la correspondance des mots de passe
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const newPassword = control.get('newPassword')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      control.get('confirmPassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
    return null;
  }

  // Soumettre l'email
  onEmailSubmit(): void {
    this.emailSubmitted = true;
    this.errorMessage = '';

    if (this.emailForm.invalid) {
      return;
    }

    this.loading = true;
    this.userEmail = this.emailForm.value.email;

    // Simulation d'envoi d'email
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.requestPasswordReset(this.userEmail).subscribe({
      //   next: () => {
      //     this.currentStep = 2;
      //     this.loading = false;
      //     this.startCountdown();
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Erreur lors de l\'envoi de l\'email';
      //     this.loading = false;
      //   }
      // });

      // Simulation de succès
      console.log(`Email de réinitialisation envoyé à: ${this.userEmail}`);
      
      this.currentStep = 2;
      this.loading = false;
      
      // Réinitialiser et redémarrer le compte à rebours
      this.countdown = 300;
      this.startCountdown();
      
    }, 1500);
  }

  // Soumettre le code
  onCodeSubmit(): void {
    this.codeSubmitted = true;
    this.errorMessage = '';

    if (this.codeForm.invalid || this.countdown <= 0) {
      if (this.countdown <= 0) {
        this.errorMessage = 'Le code a expiré. Veuillez en demander un nouveau.';
      }
      return;
    }

    this.loading = true;

    // Récupérer le code complet
    const code = Object.values(this.codeForm.value).join('');

    // Vérifier le code (simulation)
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.verifyResetCode(this.userEmail, code).subscribe({
      //   next: () => {
      //     this.currentStep = 3;
      //     this.loading = false;
      //     this.stopCountdown();
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Code invalide';
      //     this.loading = false;
      //   }
      // });

      // Simulation (le code de test est '123456')
      if (code === this.testCode) {
        this.currentStep = 3;
        this.loading = false;
        this.stopCountdown();
      } else {
        this.errorMessage = 'Code incorrect. Veuillez réessayer.';
        this.loading = false;
      }
    }, 1000);
  }

  // Soumettre le nouveau mot de passe
  onPasswordSubmit(): void {
    this.passwordSubmitted = true;
    this.errorMessage = '';

    if (this.passwordForm.invalid) {
      return;
    }

    this.loading = true;
    const newPassword = this.passwordForm.value.newPassword;

    // Simulation de mise à jour du mot de passe
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.resetPassword(this.userEmail, newPassword, this.getFullCode()).subscribe({
      //   next: () => {
      //     this.currentStep = 4;
      //     this.loading = false;
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Erreur lors de la réinitialisation';
      //     this.loading = false;
      //   }
      // });

      // Simulation de succès
      console.log(`Mot de passe mis à jour pour: ${this.userEmail}`);
      
      this.currentStep = 4;
      this.loading = false;
      
      // En production, vous pourriez vouloir connecter automatiquement l'utilisateur
      // ou lui demander de se connecter avec son nouveau mot de passe
      
    }, 1500);
  }

  // Gestion du code à 6 chiffres
  onCodeInput(event: any, index: number): void {
    const input = event.target;
    const value = input.value;
    
    // N'accepter que les chiffres
    if (!/^\d$/.test(value)) {
      input.value = '';
      return;
    }
    
    // Passer au champ suivant
    if (value && index < 5) {
      const nextInput = document.querySelector(`[formControlName="digit${index + 1}"]`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    }
    
    // Mettre à jour le formulaire
    this.codeForm.get(`digit${index}`)?.setValue(value);
  }

  onCodeKeyDown(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;
    
    // Gestion de la touche retour arrière
    if (event.key === 'Backspace' && !input.value && index > 0) {
      const prevInput = document.querySelector(`[formControlName="digit${index - 1}"]`) as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
        prevInput.select();
      }
    }
    
    // Gestion des flèches
    if (event.key === 'ArrowLeft' && index > 0) {
      const prevInput = document.querySelector(`[formControlName="digit${index - 1}"]`) as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
        prevInput.select();
      }
      event.preventDefault();
    }
    
    if (event.key === 'ArrowRight' && index < 5) {
      const nextInput = document.querySelector(`[formControlName="digit${index + 1}"]`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
        nextInput.select();
      }
      event.preventDefault();
    }
  }

  // Obtenir le code complet
  getFullCode(): string {
    return Object.values(this.codeForm.value).join('');
  }

  // Renvoyer le code
  resendCode(): void {
    if (this.resendCooldown > 0) return;
    
    this.loading = true;
    this.errorMessage = '';
    
    // Simulation d'envoi
    setTimeout(() => {
      // En production, utilisez:
      // this.authService.resendResetCode(this.userEmail).subscribe({
      //   next: () => {
      //     this.loading = false;
      //     this.countdown = 300;
      //     this.startCountdown();
      //     this.resendCooldown = 60; // 60 secondes de cooldown
      //     this.startResendCooldown();
      //   },
      //   error: (error) => {
      //     this.errorMessage = error.message || 'Erreur lors de l\'envoi du code';
      //     this.loading = false;
      //   }
      // });

      // Simulation
      console.log(`Code renvoyé à: ${this.userEmail}`);
      
      this.loading = false;
      this.countdown = 300;
      this.startCountdown();
      this.resendCooldown = 60; // 60 secondes de cooldown
      this.startResendCooldown();
      
    }, 1000);
  }

  // Changer d'email
  changeEmail(): void {
    this.currentStep = 1;
    this.emailSubmitted = false;
    this.emailForm.reset();
    this.stopCountdown();
  }

  // Basculer la visibilité des mots de passe
  toggleNewPasswordVisibility(): void {
    this.showNewPassword = !this.showNewPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // Calculer la force du mot de passe
  calculatePasswordStrength(password: string): void {
    if (!password) {
      this.passwordStrength = 0;
      return;
    }
    
    // Critères
    this.hasMinLength = password.length >= 8;
    this.hasUpperCase = /[A-Z]/.test(password);
    this.hasLowerCase = /[a-z]/.test(password);
    this.hasNumber = /\d/.test(password);
    this.hasSpecialChar = /[@$!%*?&]/.test(password);
    
    // Calculer le score
    let score = 0;
    if (this.hasMinLength) score += 20;
    if (this.hasUpperCase) score += 20;
    if (this.hasLowerCase) score += 20;
    if (this.hasNumber) score += 20;
    if (this.hasSpecialChar) score += 20;
    
    this.passwordStrength = score;
  }

  // Obtenir le texte de force du mot de passe
  getPasswordStrengthText(): string {
    if (this.passwordStrength < 40) return 'Faible';
    if (this.passwordStrength < 60) return 'Moyen';
    if (this.passwordStrength < 80) return 'Bon';
    return 'Fort';
  }

  // Formater le temps (MM:SS)
  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  // Gérer le compte à rebours
  startCountdown(): void {
    this.stopCountdown();
    
    this.countdownSubscription = interval(1000).subscribe(() => {
      if (this.countdown > 0) {
        this.countdown--;
      } else {
        this.stopCountdown();
      }
    });
  }

  stopCountdown(): void {
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }

  // Gérer le cooldown pour renvoyer le code
  startResendCooldown(): void {
    if (this.cooldownSubscription) {
      this.cooldownSubscription.unsubscribe();
    }
    
    this.cooldownSubscription = interval(1000).subscribe(() => {
      if (this.resendCooldown > 0) {
        this.resendCooldown--;
      } else {
        this.cooldownSubscription?.unsubscribe();
      }
    });
  }

  // Auto-focus sur le premier champ de code
  focusFirstCodeInput(): void {
    setTimeout(() => {
      const firstInput = document.querySelector('[formControlName="digit0"]') as HTMLInputElement;
      if (firstInput) {
        firstInput.focus();
      }
    }, 100);
  }

  // Vérifier si l'email existe (simulation)
  checkEmailExists(email: string): boolean {
    // En production, vérifiez avec votre API
    const existingEmails = ['admin@planium.com', 'user@example.com', 'test@planium.com'];
    return existingEmails.includes(email.toLowerCase());
  }
}