// pages/annonce-details/annonce-details.component.ts - VERSION CORRIGÉE
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Annonce, PublicAnnonceService } from '../services/public-annonce-service';

@Component({
  selector: 'app-annonce-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './annonce-details.html',
  styleUrls: ['./annonce-details.css']
})
export class AnnonceDetails implements OnInit, OnDestroy {
  annonce?: Annonce;
  similarAnnonces: Annonce[] = [];
  isLoading = true;
  errorMessage = '';
  showContactInfo = false;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private annonceService: PublicAnnonceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.route.paramMap.subscribe(params => {
        const id = params.get('id');
        console.log('ID reçu:', id);
        
        if (!id) {
          this.router.navigate(['/annonces']);
          return;
        }
        
        this.fetchAnnonce(id);
      })
    );
  }

  fetchAnnonce(id: string): void {
    console.log('fetchAnnonce appelé avec ID:', id);
    
    this.isLoading = true;
    this.errorMessage = '';
    this.annonce = undefined;
    
    // Forcer la détection de changement pour montrer le loading
    this.cdr.detectChanges();

    this.annonceService.getAnnonceById(id).subscribe({
      next: (response) => {
        console.log('✅ Données reçues:', response);
        
        // Normaliser UNE SEULE FOIS
        this.annonce = this.normalizeAnnonceData(response);
        console.log('✅ Annonce après normalisation:', this.annonce);
        
        this.isLoading = false;
        this.errorMessage = '';
        
        // Forcer la détection de changement
        this.cdr.detectChanges();
        
        console.log('✅ État final - isLoading:', this.isLoading, 'annonce:', !!this.annonce);
        
        // Charger les annonces similaires
        if (this.annonce?.serviceType) {
          this.loadSimilarAnnonces(this.annonce);
        }
      },
      error: (error) => {
        console.error('❌ Erreur:', error);
        this.isLoading = false;
        this.errorMessage = 'Impossible de charger l\'annonce.';
        
        // Créer une annonce de démo
        this.annonce = this.createDefaultAnnonce(id);
        this.cdr.detectChanges();
      }
    });
  }

  // UNE SEULE méthode de normalisation
  normalizeAnnonceData(data: any): Annonce {
    console.log('🔧 Normalisation des données');
    
    if (!data) {
      console.warn('Données vides, création par défaut');
      return this.createDefaultAnnonce('unknown');
    }
    
    // Créer l'objet Annonce complet
    const normalized: Annonce = {
      // Champs de base
      id: data.id || 0,
      uuid: data.uuid || data.id?.toString() || 'unknown',
      titre: data.titre || 'Sans titre',
      description: data.description || 'Pas de description',
      serviceType: data.serviceType || 'AUTRE',
    
      annonceType: data.annonceType || 'PUBLIC',
      prix: data.prix || 0,
      currency: data.currency || 'MAD',
      location: data.location || 'Non spécifié',
      dateDebut: data.dateDebut || new Date().toISOString(),
      dateFin: data.dateFin,
      contactEmail: data.contactEmail || 'contact@example.com',
      contactPhone: data.contactPhone,
      isActive: data.isActive !== undefined ? data.isActive : true,
      createdAt: data.createdAt || new Date().toISOString(),
      updatedAt: data.updatedAt || new Date().toISOString(),
      
      // Champs qui n'existent pas dans l'API
      views: 0, // Valeur par défaut
      community: {
        id: 'default-community',
        name: 'Communauté'
      }
    };
    
    return normalized;
  }

  createDefaultAnnonce(id: string): Annonce {
    return {
      id: 0,
      uuid: id,
      titre: 'Annonce de démonstration',
      description: 'Ceci est une annonce de démonstration.',
      serviceType: 'AUTRE',

      annonceType: 'PUBLIC',
      prix: 0,
      currency: 'MAD',
      location: 'Non spécifié',
      dateDebut: new Date().toISOString(),
      contactEmail: 'demo@example.com',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      community: {
        id: 'default',
        name: 'Communauté de démonstration'
      }
    };
  }

  loadSimilarAnnonces(annonce: Annonce): void {
    console.log('Chargement annonces similaires...');
    
    this.annonceService.getSimilarAnnonces(annonce.uuid, annonce.serviceType)
      .subscribe({
        next: (annonces) => {
          this.similarAnnonces = annonces.slice(0, 4);
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.warn('Erreur annonces similaires:', error);
          this.similarAnnonces = [];
        }
      });
  }

  // Méthodes utilitaires inchangées
  formatPrice(prix?: number, currency: string = 'MAD'): string {
    if (prix === undefined || prix === null || prix === 0) {
      return 'Prix sur demande';
    }
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency
    }).format(prix);
  }

  formatDate(dateString?: string): string {
    if (!dateString) return 'Non spécifié';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  }

  getServiceIcon(serviceType: string): string {
    const icons: {[key: string]: string} = {
      'TRANSFERT_ARGENT': 'bi-cash-coin',
      'VOYAGE_GP': 'bi-airplane',
      'TRANSPORT_COLIS': 'bi-truck',
      'LOCATION': 'bi-house',
      'COURSES': 'bi-basket',
      'RESTAURATION': 'bi-egg-fried'
    };
    return icons[serviceType] || 'bi-megaphone';
  }

  getServiceColor(serviceType: string): string {
    const colors: {[key: string]: string} = {
      'TRANSFERT_ARGENT': 'success',
      'VOYAGE_GP': 'primary',
      'TRANSPORT_COLIS': 'warning',
      'LOCATION': 'info',
      'COURSES': 'secondary',
      'RESTAURATION': 'danger'
    };
    return colors[serviceType] || 'secondary';
  }

  getServiceTypeDisplay(serviceType: string): string {
    const displayNames: {[key: string]: string} = {
      'TRANSFERT_ARGENT': 'Transfert d\'argent',
      'VOYAGE_GP': 'Voyage GP',
      'TRANSPORT_COLIS': 'Transport de colis',
      'LOCATION': 'Location',
      'COURSES': 'Courses',
      'RESTAURATION': 'Restauration'
    };
    return displayNames[serviceType] || serviceType?.replace(/_/g, ' ') || 'Service';
  }

  toggleContactInfo(): void {
    this.showContactInfo = !this.showContactInfo;
    this.cdr.detectChanges();
  }

  copyToClipboard(text: string): void {
    if (!text) return;
    
    navigator.clipboard.writeText(text).then(() => {
      alert('Copié dans le presse-papier !');
    }).catch(err => {
      console.error('Erreur de copie:', err);
    });
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}