// services/public-annonce.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../shared/environment/environment';

export interface Annonce {
  id: number;
  uuid: string;
  titre: string;
  description: string;
  serviceType: string;
  annonceType: 'PUBLIC' | 'PRIVATE';
  prix?: number;
  currency: string;
  location: string;
  dateDebut: string;
  dateFin?: string;
  contactEmail: string;
  contactPhone?: string;
  views: number;
  isActive: boolean;
  community?: {
    id: string;
    name: string;
    logo?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AnnonceFilters {
  search?: string;
  serviceType?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'date' | 'price_asc' | 'price_desc' | 'views';
}

@Injectable({
  providedIn: 'root'
})
export class PublicAnnonceService {
  private apiUrl = `${environment.baseUrl}/annonces`;

  constructor(private http: HttpClient) {}

  
// services/public-annonce.service.ts - CORRECTION FINALE
getPublicAnnonces(filters?: AnnonceFilters): Observable<Annonce[]> {
  let params = new HttpParams();
  
  if (filters) {
    if (filters.search) params = params.set('search', filters.search);
    if (filters.serviceType) params = params.set('serviceType', filters.serviceType);
    if (filters.location) params = params.set('location', filters.location);
    if (filters.minPrice !== undefined) params = params.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice !== undefined) params = params.set('maxPrice', filters.maxPrice.toString());
    if (filters.sortBy) params = params.set('sortBy', filters.sortBy);
  }
  
  // CORRECTION: Utiliser la bonne URL
  return this.http.get<Annonce[]>(`${this.apiUrl}/public`).pipe(
    catchError(error => {
      console.error('Erreur API, utilisation des données mockées:', error);
      return this.getMockAnnonces();
    })
  );
}
private getMockAnnonces(): Observable<Annonce[]> {
  const mockAnnonces: Annonce[] = [
    {
      id: 1,
      uuid: 'mock-1',
      titre: 'Transfert d\'argent Sénégal - France',
      description: 'Service de transfert rapide et sécurisé vers le Sénégal.',
      serviceType: 'TRANSFERT_ARGENT',
      annonceType: 'PUBLIC',
      prix: 500,
      currency: 'MAD',
      location: 'Paris, France',
      dateDebut: new Date().toISOString(),
      contactEmail: 'contact@transfert.com',
      views: 150,
      isActive: true,
      community: {
        id: 'comm-1',
        name: 'Diaspora Sénégalaise de Paris'
      },
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-15').toISOString()
    },
    // ... autres annonces mockées
  ];
  
  return of(mockAnnonces);
}

  // Récupérer une annonce par ID - Version corrigée
  getAnnonceById(id: string): Observable<Annonce> {
    // Pour les annonces publiques, pas besoin d'authentification
    // Assure-toi que ton backend a une route publique pour récupérer une annonce par ID
    return this.http.get<{data: Annonce}>(`${this.apiUrl}/public/${id}`).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Erreur lors du chargement de l\'annonce:', error);
        // Si la route /public/{id} n'existe pas, essaie la route normale
        // (mais attention à l'interception du token)
        return this.http.get<{data: Annonce}>(`${this.apiUrl}/${id}`).pipe(
          map(response => response.data),
          catchError(secondError => {
            console.error('Erreur secondaire:', secondError);
            throw secondError;
          })
        );
      })
    );
  }

  // Incrémenter les vues - Version corrigée
  incrementViews(id: string): Observable<void> {
    // Cette route devrait être publique ou ne pas nécessiter d'authentification
    return this.http.post<void>(`${this.apiUrl}/${id}/views`, {}).pipe(
      catchError(error => {
        console.error('Erreur lors de l\'incrémentation des vues:', error);
        // Retourner un observable vide pour ne pas casser le flux
        return of(undefined as void);
      })
    );
  }

  // Récupérer les annonces par catégorie - Version corrigée
  getAnnoncesByCategory(category: string): Observable<Annonce[]> {
    // Cette route devrait être publique
    return this.http.get<{data: Annonce[]}>(`${this.apiUrl}/category/${category}`).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Erreur lors du chargement par catégorie:', error);
        // Si la route par catégorie échoue, utiliser la route publique avec filtre
        return this.getPublicAnnonces({ serviceType: category });
      })
    );
  }

  // Récupérer les annonces similaires - Version corrigée
  getSimilarAnnonces(annonceUuid: string, serviceType: string): Observable<Annonce[]> {
    // Cette route devrait être publique
    return this.http.get<{data: Annonce[]}>(`${this.apiUrl}/public/${annonceUuid}`, {
      params: new HttpParams().set('serviceType', serviceType)
    }).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Erreur lors du chargement des annonces similaires:', error);
        // Fallback: récupérer les annonces de la même catégorie
        return this.getAnnoncesByCategory(serviceType).pipe(
          map(annonces => annonces.filter(a => a.uuid !== annonceUuid).slice(0, 4))
        );
      })
    );
  }

  // Récupérer les statistiques globales - Version corrigée
  getGlobalStats(): Observable<any> {
    // Cette route devrait être publique
    return this.http.get(`${this.apiUrl}/stats`).pipe(
      catchError(error => {
        console.error('Erreur statistiques:', error);
        // Retourner des stats par défaut
        return of({
          totalAnnonces: 0,
          totalCategories: 0,
          totalCommunities: 0
        });
      })
    );
  }

  // NOUVELLE MÉTHODE: Recherche avancée avec gestion des erreurs améliorée
  searchAnnonces(searchTerm: string, filters?: AnnonceFilters): Observable<Annonce[]> {
    let params = new HttpParams();
    
    if (searchTerm) params = params.set('search', searchTerm);
    
    if (filters) {
      if (filters.serviceType) params = params.set('serviceType', filters.serviceType);
      if (filters.location) params = params.set('location', filters.location);
      if (filters.minPrice !== undefined) params = params.set('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== undefined) params = params.set('maxPrice', filters.maxPrice.toString());
    }
    
    return this.http.get<{data: Annonce[]}>(`${this.apiUrl}/search`, { params }).pipe(
      map(response => response.data || []),
      catchError(error => {
        console.error('Erreur lors de la recherche:', error);
        // Fallback: utiliser la méthode getPublicAnnonces avec filtrage côté client
        return this.getPublicAnnonces(filters).pipe(
          map(annonces => {
            if (searchTerm) {
              const term = searchTerm.toLowerCase();
              return annonces.filter(annonce => 
                annonce.titre?.toLowerCase().includes(term) ||
                annonce.description?.toLowerCase().includes(term) ||
                annonce.location?.toLowerCase().includes(term)
              );
            }
            return annonces;
          })
        );
      })
    );
  }

  // NOUVELLE MÉTHODE: Vérifier la disponibilité de l'API
  checkApiAvailability(): Observable<boolean> {
    return this.http.get<{status: string}>(`${environment.baseUrl}/health`).pipe(
      map(response => response.status === 'UP'),
      catchError(error => {
        console.warn('API non disponible:', error);
        return of(false);
      })
    );
  }
}