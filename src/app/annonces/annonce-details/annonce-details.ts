// pages/annonce-details/annonce-details.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgClass, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Annonce, PublicAnnonceService } from '../services/public-annonce-service';


@Component({
  selector: 'app-annonce-details',
  standalone: true,
  imports: [CommonModule, RouterLink, TitleCasePipe],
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
    private annonceService: PublicAnnonceService
  ) {}

  ngOnInit(): void {
    this.loadAnnonceDetails();
  }

  loadAnnonceDetails(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/annonces']);
      return;
    }

    const subscription = this.annonceService.getAnnonceById(id).subscribe({
      next: (annonce) => {
        this.annonce = annonce;
        this.isLoading = false;
        
        // Incrémenter les vues
        this.annonceService.incrementViews(id).subscribe();
        
        // Charger les annonces similaires
        if (annonce.serviceType) {
          this.loadSimilarAnnonces(annonce);
        }
      },
      error: (error) => {
        this.errorMessage = 'Annonce non trouvée ou supprimée';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
    
    this.subscriptions.push(subscription);
  }

  loadSimilarAnnonces(annonce: Annonce): void {
    const subscription = this.annonceService.getSimilarAnnonces(
      annonce.uuid || annonce.uuid, 
      annonce.serviceType
    ).subscribe({
      next: (annonces) => {
        this.similarAnnonces = annonces.filter(a => 
          (a.id !== annonce.id && a.uuid !== annonce.uuid)
        ).slice(0, 4);
      },
      error: (error) => {
        console.error('Erreur chargement similaires:', error);
      }
    });
    
    this.subscriptions.push(subscription);
  }

  formatPrice(prix?: number, currency: string = 'MAD'): string {
    if (prix === undefined || prix === null) return 'Prix sur demande';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency
    }).format(prix);
  }

  formatDate(dateString: string): string {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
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
    return serviceType?.replace(/_/g, ' ') || 'Service';
  }

  toggleContactInfo(): void {
    this.showContactInfo = !this.showContactInfo;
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