// auth.service.ts - VERSION CORRIGÉE POUR VOTRE BACKEND
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../../shared/environment/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

// Interface qui correspond à VOTRE réponse backend
export interface BackendLoginResponse {
  data: {
    accessToken: string;  // C'est votre token JWT
    token: string;        // refresh token ou autre token
    isTwoFactorAuthentication: boolean;
  };
}

// Interface pour votre app Angular
export interface LoginResponse {
  token: string;
  refreshToken?: string;
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl: string = environment.baseUrl;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  private tokenKey = 'planium_token';
  private userKey = 'planium_user';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {
    this.currentUserSubject = new BehaviorSubject<any>(
      localStorage.getItem(this.userKey) ? JSON.parse(localStorage.getItem(this.userKey)!) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

    setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    console.log(' Token stocké');
  }

  // **IMPORTANT : Cette méthode DOIT utiliser POST**
  login(email: string, password: string): Observable<any> {
    const loginData = { email, password };
    
    console.log(' Envoi de la requête POST à:', `${this.apiUrl}/auth/login`);
    console.log(' Données:', loginData);
    
    // FORCEZ la méthode POST avec des headers explicites
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    
    return this.http.post<any>(`${this.apiUrl}/auth/login`, loginData, { headers })
      .pipe(
        map(response => {
          console.log(' Réponse du serveur:', response);
          
          // Votre backend retourne { data: { accessToken: "...", token: "..." } }
          if (response.data && response.data.accessToken) {
            const token = response.data.accessToken;
            
            // Stocker le token
            localStorage.setItem(this.tokenKey, token);
            
            // Extraire les infos utilisateur du JWT
            try {
              const payload = this.decodeJwt(token);
              const userInfo = {
                id: payload.sub || email,
                email: email,
                name: email.split('@')[0],
                role: payload.role || 'user'
              };
              
              localStorage.setItem(this.userKey, JSON.stringify(userInfo));
              this.currentUserSubject.next(userInfo);
            } catch (e) {
              console.warn(' Impossible de décoder le JWT:', e);
            }
            
            return response;
          } else {
            throw new Error('Token manquant dans la réponse');
          }
        }),
        catchError(error => {
          console.error(' Erreur de connexion:', error);
          
          let errorMessage = 'Erreur de connexion';
          if (error.status === 401) {
            errorMessage = 'Email ou mot de passe incorrect';
          }
          
          return throwError(() => new Error(errorMessage));
        })
      );
  }

  private decodeJwt(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Erreur de décodage JWT:', e);
      return {};
    }
  }


  private extractUserIdFromToken(payload: any): number {
    // Essayez différents champs possibles
    if (payload.id) return payload.id;
    if (payload.userId) return payload.userId;
    if (payload.sub && !isNaN(parseInt(payload.sub))) return parseInt(payload.sub);
    
    // Générer un ID à partir de l'email (pour le développement)
    if (payload.sub) {
      let hash = 0;
      for (let i = 0; i < payload.sub.length; i++) {
        hash = ((hash << 5) - hash) + payload.sub.charCodeAt(i);
        hash = hash & hash;
      }
      return Math.abs(hash);
    }
    
    return Date.now(); // Fallback
  }


  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    try {
      // Vérifier l'expiration du token JWT
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      
      if (isExpired) {
        this.logout();
        return false;
      }
      
      return true;
    } catch {
      this.logout();
      return false;
    }
  }

  hasRole(role: string): boolean {
    const user = this.currentUserValue;
    return user && user.role === role;
  }

  getUser(): any {
    return this.currentUserValue;
  }

  register(signupData: any): Observable<{ uuid: string }> {
    console.log(' Envoi inscription étape 1:', signupData);
    
    return this.http.post(`${this.apiUrl}/auth/`, signupData)
      .pipe(
        map((response: any) => {
          console.log(' Réponse inscription étape 1:', response);
          
          // Vérifier la structure de la réponse
          if (response.data?.uuid) {
            return { uuid: response.data.uuid };
          } else if (response.uuid) {
            return { uuid: response.uuid };
          } else {
            throw new Error('UUID non reçu dans la réponse');
          }
        }),
        catchError(error => {
          console.error(' Erreur inscription étape 1:', error);
          return this.handleError(error);
        })
      );
  }

   private handleError(error: any): Observable<never> {
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error instanceof ErrorEvent) {
      // Erreur client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur serveur
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Données invalides';
          break;
        case 401:
          errorMessage = error.error?.message || 'Non autorisé';
          break;
        case 403:
          errorMessage = error.error?.message || 'Accès interdit';
          break;
        case 404:
          errorMessage = error.error?.message || 'Ressource non trouvée';
          break;
        case 409:
          errorMessage = error.error?.message || 'Conflit (ex: email déjà utilisé)';
          break;
        case 422:
          errorMessage = error.error?.message || 'Validation échouée';
          break;
        case 429:
          errorMessage = 'Trop de tentatives. Veuillez réessayer plus tard';
          break;
        case 500:
          errorMessage = 'Erreur serveur. Veuillez réessayer plus tard';
          break;
        default:
          errorMessage = `Erreur ${error.status}: ${error.message}`;
      }
    }
    
    console.error(' Erreur AuthService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}