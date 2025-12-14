
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, catchError, delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { SignupStepOneRequest, SignupStepTwoRequest } from '../../../shared/modeles/signup';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  private tokenKey = 'planium_token';
  private userKey = 'planium_user';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {
    const savedToken = localStorage.getItem(this.tokenKey);
    const savedUser = localStorage.getItem(this.userKey);
    
    this.currentUserSubject = new BehaviorSubject<any>(
      savedUser ? JSON.parse(savedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token; // Vérifier aussi l'expiration en production
  }

  login(email: string, password: string): Observable<any> {
    // En production, utilisez:
    // return this.http.post<any>('/api/auth/login', { email, password })
    //   .pipe(
    //     map(response => {
    //       if (response.token) {
    //         localStorage.setItem(this.tokenKey, response.token);
    //         localStorage.setItem(this.userKey, JSON.stringify(response.user));
    //         this.currentUserSubject.next(response.user);
    //       }
    //       return response;
    //     })
    //   );

    // Simulation
    return of({
      token: 'jwt-token-' + Date.now(),
      user: {
        id: 1,
        email: email,
        name: email.split('@')[0],
        role: 'admin'
      }
    }).pipe(
      map(response => {
        localStorage.setItem(this.tokenKey, response.token);
        localStorage.setItem(this.userKey, JSON.stringify(response.user));
        this.currentUserSubject.next(response.user);
        return response;
      }),
      catchError(error => {
        throw new Error('Email ou mot de passe incorrect');
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  // Vérifier si l'utilisateur a un rôle spécifique
  hasRole(role: string): boolean {
    const user = this.currentUserValue;
    return user && user.role === role;
  }

  // Récupérer l'utilisateur actuel
  getUser(): any {
    return this.currentUserValue;
  }

  
  // Inscription étape 1
  registerStepOne(data: SignupStepOneRequest): Observable<any> {
    // En production:
    // return this.http.post<any>('/api/auth/register/step-one', data);
    
    // Simulation
    return of({
      success: true,
      message: 'Inscription initiée avec succès',
      uuid: 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx',
      requiresConfirmation: true
    }).pipe(
      delay(1500),
      catchError(error => {
        throw new Error('Erreur lors de l\'inscription. Veuillez réessayer.');
      })
    );
  }

  // Inscription étape 2 (confirmation)
  registerStepTwo(data: SignupStepTwoRequest): Observable<any> {
    // En production:
    // return this.http.post<any>('/api/auth/register/step-two', data);
    
    // Simulation
    return of({
      success: true,
      message: 'Compte confirmé avec succès',
      token: 'jwt-token-' + Date.now(),
      user: {
        id: Math.floor(Math.random() * 1000),
        email: 'user@example.com',
        firstname: 'John',
        lastname: 'Doe',
        role: 'user'
      }
    }).pipe(
      delay(1500),
      catchError(error => {
        throw new Error('Code de confirmation invalide ou expiré.');
      })
    );
  }

  // Renvoyer l'email de confirmation
  resendConfirmationEmail(email: string): Observable<any> {
    // En production:
    // return this.http.post<any>('/api/auth/resend-confirmation', { email });
    
    // Simulation
    return of({
      success: true,
      message: 'Email de confirmation renvoyé'
    }).pipe(
      delay(1000),
      catchError(error => {
        throw new Error('Impossible de renvoyer l\'email. Veuillez réessayer.');
      })
    );
  }
}