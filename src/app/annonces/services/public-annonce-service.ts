// services/public-annonce.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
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
getAnnonces(): Observable<Annonce[]> {
    return this.http.get<Annonce[]>(this.apiUrl+"/public");
  }
  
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

// services/public-annonce.service.ts
getAnnonceById(id: string): Observable<Annonce> {
  const url = `${this.apiUrl}/${id}`;
  console.log('📡 Appel GET à:', url);
  
  return this.http.get<Annonce>(url).pipe(
    tap(response => {
      console.log('📥 Réponse brute de l\'API:', response);
      console.log('📥 Type de réponse:', typeof response);
      console.log('📥 Réponse est un tableau?', Array.isArray(response));
    }),
    catchError(error => {
      console.error('❌ Erreur API getAnnonceById:', error);
      console.error('❌ URL:', error.url);
      console.error('❌ Status:', error.status);
      
      // Essayer la route publique comme fallback
      const publicUrl = `${this.apiUrl}/public/${id}`;
      console.log('🔄 Essai route publique:', publicUrl);
      
      return this.http.get<Annonce>(publicUrl).pipe(
        catchError(publicError => {
          console.error('❌ Erreur route publique:', publicError);
          // Créer une annonce mock pour le développement
          return of(this.createMockAnnonce(id));
        })
      );
    })
  );
}

private createMockAnnonce(id: string): Annonce {
  console.log('🛠️ Création annonce mockée pour ID:', id);
  
  return {
    id: 15,
    uuid: id,
    titre: 'Transport de colis - Démo',
    description: 'Je transporte des colis entre différentes villes.',
    serviceType: 'TRANSPORT_COLIS',

    annonceType: 'PUBLIC',
    prix: 200.0,
    currency: 'MAD',
    location: 'Moustakbal',
    dateDebut: '2025-12-18T15:57:47',
    dateFin: '2025-12-25T15:57:47',
    contactEmail: 'ange@gmail.com',
    contactPhone: '+212619336478',
    isActive: true,

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 0,
    community: {
      id: 'default',
      name: 'Communauté de transport'
    }
  };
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

  

// Normaliser l'annonce pour s'assurer qu'elle a toutes les propriétés
private normalizeAnnonce(annonce: any): Annonce {
  return {
    id: annonce.id || 0,
    uuid: annonce.uuid || annonce.id?.toString() || '',
    titre: annonce.titre || 'Sans titre',
    description: annonce.description || 'Pas de description',
    serviceType: annonce.serviceType || 'AUTRE',
    annonceType: annonce.annonceType || 'PUBLIC',
    prix: annonce.prix || 0,
    currency: annonce.currency || 'MAD',
    location: annonce.location || 'Non spécifié',
    dateDebut: annonce.dateDebut || new Date().toISOString(),
    dateFin: annonce.dateFin,
    contactEmail: annonce.contactEmail || 'email@example.com',
    contactPhone: annonce.contactPhone,
    views: annonce.views || 0,
    isActive: annonce.isActive !== undefined ? annonce.isActive : true,
    community: annonce.community || {
      id: 'default',
      name: 'Communauté'
    },
    createdAt: annonce.createdAt || new Date().toISOString(),
    updatedAt: annonce.updatedAt || new Date().toISOString()
  };
}

// // Corriger incrementViews pour éviter l'erreur 403
// incrementViews(id: string): Observable<any> {
//   const url = `${this.apiUrl}/${id}/views`;
//   console.log(`Incrementing views for ${id}`);
  
//   return this.http.post(url, {}).pipe(
//     catchError(error => {
//       console.warn(`Impossible d'incrémenter les vues (${error.status}):`, error.message);
//       // Ne pas lancer d'erreur, juste logger et continuer
//       return of({ success: false, message: 'Views non incrémentées' });
//     })
//   );
// }

// Corriger getSimilarAnnonces
getSimilarAnnonces(annonceUuid: string, serviceType: string): Observable<Annonce[]> {
  // Essayer de récupérer toutes les annonces puis filtrer
  return this.getAnnonces().pipe(
    map(annonces => {
      return annonces.filter(a => 
        a.uuid !== annonceUuid && 
        a.serviceType === serviceType &&
        a.isActive
      ).slice(0, 4);
    }),
    catchError(error => {
      console.warn('Erreur récupération annonces similaires:', error);
      return of([]);
    })
  );
}
}