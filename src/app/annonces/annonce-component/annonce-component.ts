// pages/annonces/annonces.component.ts
import { Component, OnInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { Subscription, debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { Annonce, AnnonceFilters, PublicAnnonceService } from '../services/public-annonce-service';
import { CountrySelectComponent } from '../../shared/country-select-component/country-select-component';

@Component({
  selector: 'app-annonces',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgClass, CountrySelectComponent],
  templateUrl: './annonce-component.html',  // CHANGER LE NOM ICI
  styleUrls: ['./annonce-component.css']    // CHANGER LE NOM ICI
})
export class AnnonceComponent implements OnInit, OnDestroy {  // Changer le nom du composant
  annonces: Annonce[] = [];
  filteredAnnonces: Annonce[] = [];
  isLoading = true;
  isSearching = false;
  errorMessage = '';
  
  // Filtres
  filters: AnnonceFilters = {};
  searchTerm = '';
  selectedService = '';
  selectedLocation = '';
  minPrice?: number;
  maxPrice?: number;
  sortBy: 'date' | 'price_asc' | 'price_desc' | 'views' = 'date';
  
  // Gestion des états
  showAdvancedFilters = false;
  @ViewChild('annoncesSection') annoncesSection!: ElementRef;
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 12;
  totalPages = 1;
  
  // Catégories
  categories = [
    { id: 'all', name: 'Toutes les annonces', icon: 'bi-grid', color: 'primary', count: 0 },
    { id: 'TRANSFERT_ARGENT', name: 'Transfert d\'argent', icon: 'bi-cash-coin', color: 'success', count: 0 },
    { id: 'VOYAGE_GP', name: 'Voyage GP', icon: 'bi-airplane', color: 'primary', count: 0 },
    { id: 'TRANSPORT_COLIS', name: 'Transport de colis', icon: 'bi-truck', color: 'warning', count: 0 },
    { id: 'LOCATION', name: 'Location', icon: 'bi-house', color: 'info', count: 0 }
  ];
  
  // Recherche en temps réel
  private searchSubject = new Subject<string>();
  private subscriptions: Subscription[] = [];
  selectedCountryCode: string = '';
  selectedRegion: string = '';
  selectedCountryName: string = '';
  paginatedAnnonces: Annonce[] = [];

  constructor(
    private annonceService: PublicAnnonceService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
  // Initialiser paginatedAnnonces comme tableau vide
  this.paginatedAnnonces = [];
  
  // Puis charger les annonces
  this.loadAnnonces();

  // Recherche en temps réel après que l'utilisateur saisit quelque chose
  this.subscriptions.push(
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(term => {
      this.filters.search = term;
      this.applyFilters();
    })
  );
}
  
  onCountrySelected(country: any): void {
    if (country) {
      this.selectedCountryName = country.name;
      console.log('Pays sélectionné:', country.name);
      this.applyFilters();
    } else {
      this.selectedCountryName = '';
      this.applyFilters();
    }
  }
  
  scrollToAnnonces(): void {
    if (this.annoncesSection && this.annoncesSection.nativeElement) {
      this.annoncesSection.nativeElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  }

  clearCountryFilter(): void {
    this.selectedCountryName = '';
    this.applyFilters();
  }
loadAnnonces(): void {
  this.isLoading = true;
  this.errorMessage = '';

  this.annonceService.getAnnonces().subscribe({
    next: (data) => {
      console.log("Annonces reçues depuis l'API:", data);
      this.annonces = data;

      // IMPORTANT: Initialiser filteredAnnonces avec TOUTES les annonces au départ
      this.filteredAnnonces = [...this.annonces];
      
      // Appliquer le tri par défaut
      this.applySorting();
      
      // Calculer la pagination
      this.calculatePagination();
      
      // Mettre à jour les annonces paginées
      this.applyPagination();
      
      // Mettre à jour les compteurs de catégories
      this.updateCategoryCounts();

      this.isLoading = false;
      this.cdr.detectChanges(); // Forcer la détection des changements
    },
    error: (err) => {
      console.error(err);
      this.errorMessage = 'Impossible de charger les annonces.';
      this.isLoading = false;

      // Fallback si erreur API
      this.loadMockData();
    }
  });
}

applyPagination(): void {
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  
  // S'assurer que filteredAnnonces existe
  if (this.filteredAnnonces && this.filteredAnnonces.length > 0) {
    this.paginatedAnnonces = this.filteredAnnonces.slice(start, end);
  } else {
    this.paginatedAnnonces = [];
  }
  
  console.log('Paginated annonces:', this.paginatedAnnonces); // Debug
}
applyFilters(): void {
  console.log('Applying filters...'); // Debug
  
  // Toujours filtrer depuis toutes les annonces
  this.filteredAnnonces = this.annonces.filter(annonce => {
    // Filtre texte
    if (this.searchTerm) {
      const s = this.searchTerm.toLowerCase();
      const titre = annonce.titre?.toLowerCase() || '';
      const description = annonce.description?.toLowerCase() || '';
      const location = annonce.location?.toLowerCase() || '';
      
      if (!titre.includes(s) && !description.includes(s) && !location.includes(s)) {
        return false;
      }
    }

    // Filtre service
    if (this.selectedService && this.selectedService !== 'all') {
      if (annonce.serviceType !== this.selectedService) return false;
    }

    // Filtre pays
    if (this.selectedCountryName) {
      const annonceLocation = annonce.location?.toLowerCase() || '';
      const country = this.selectedCountryName.toLowerCase();
      if (!annonceLocation.includes(country)) {
        return false;
      }
    }

    // Filtre prix
    if (this.minPrice !== undefined && (annonce.prix ?? 0) < this.minPrice) return false;
    if (this.maxPrice !== undefined && (annonce.prix ?? 0) > this.maxPrice) return false;

    return true;
  });

  console.log('Filtered annonces:', this.filteredAnnonces); // Debug

  // Tri
  this.applySorting();

  // Pagination
  this.currentPage = 1;
  this.calculatePagination();
  this.applyPagination();

  // Mise à jour catégories
  this.updateCategoryCounts();
  
  // Forcer la détection des changements
  this.cdr.detectChanges();
}


  // Méthode de fallback avec données mockées CORRIGÉE
  private loadMockData(): void {
    console.log('Chargement des données mockées'); // DEBUG
    this.annonces = [
      {
        id: 1,
        uuid: 'mock-1',
        titre: 'Transfert d\'argent Sénégal - France',
        description: 'Service de transfert rapide et sécurisé vers le Sénégal. Taux compétitifs, envoi immédiat.',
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
      {
        id: 2,
        uuid: 'mock-2',
        titre: 'Voyage GP Dakar - Paris',
        description: 'Voyage groupé Paris-Dakar départ fin décembre. Bagages inclus, service VIP.',
        serviceType: 'VOYAGE_GP',
        annonceType: 'PUBLIC',
        prix: 1200,
        currency: 'MAD',
        location: 'Dakar, Sénégal',
        dateDebut: new Date('2024-12-20').toISOString(),
        dateFin: new Date('2024-12-31').toISOString(),
        contactEmail: 'voyage@gp.com',
        views: 89,
        isActive: true,
        community: {
          id: 'comm-2',
          name: 'Association des Transporteurs'
        },
        createdAt: new Date('2024-01-10').toISOString(),
        updatedAt: new Date('2024-01-10').toISOString()
      },
      {
        id: 3,
        uuid: 'mock-3',
        titre: 'Transport de colis France - Sénégal',
        description: 'Transport sécurisé de colis et bagages. Suivi en temps réel, assurance incluse.',
        serviceType: 'TRANSPORT_COLIS',
        annonceType: 'PUBLIC',
        prix: 300,
        currency: 'MAD',
        location: 'Lyon, France',
        dateDebut: new Date().toISOString(),
        contactEmail: 'transport@colis.com',
        contactPhone: '+33 6 12 34 56 78',
        views: 245,
        isActive: true,
        community: {
          id: 'comm-3',
          name: 'Communauté Lyonnaise'
        },
        createdAt: new Date('2024-01-05').toISOString(),
        updatedAt: new Date('2024-01-05').toISOString()
      },
      {
        id: 4,  // CORRIGER L'ID (était 1)
        uuid: 'mock-4',
        titre: 'Appartement meublé à Dakar Plateau',
        description: 'Appartement T3 meublé, proche centre ville, climatisation, internet haut débit.',
        serviceType: 'LOCATION',
        annonceType: 'PUBLIC',
        prix: 4500,
        currency: 'MAD',
        location: 'Dakar Plateau, Sénégal',
        dateDebut: new Date('2024-02-01').toISOString(),
        contactEmail: 'location@dakar.com',
        views: 178,
        isActive: true,
        community: {
          id: 'comm-4',
          name: 'Agence Immobilière Dakar'
        },
        createdAt: new Date('2024-01-03').toISOString(),
        updatedAt: new Date('2024-01-03').toISOString()
      }
    ];
    
    this.filteredAnnonces = [...this.annonces];
    this.applySorting();
    this.updateCategoryCounts();
    this.calculatePagination();
    console.log('Données mockées chargées:', this.filteredAnnonces); // DEBUG
  }
  
  onSearchChange(): void {
    this.searchSubject.next(this.searchTerm);
  }
  
  trackByAnnonce(index: number, annonce: Annonce): number {
    return annonce.id;
  }

  // applyFilters(): void {
  //   this.filteredAnnonces = this.annonces.filter(annonce => {
  //     if (this.selectedCountryName) {
  //       const location = annonce.location?.toLowerCase() || '';
  //       const country = this.selectedCountryName.toLowerCase();
        
  //       if (!location.includes(country)) {
  //         return false;
  //       }
  //     }
      
  //     // Filtre par recherche
  //     if (this.filters.search) {
  //       const search = this.filters.search.toLowerCase();
  //       const matchesSearch = 
  //         (annonce.titre?.toLowerCase() || '').includes(search) ||
  //         (annonce.description?.toLowerCase() || '').includes(search) ||
  //         (annonce.location?.toLowerCase() || '').includes(search);
        
  //       if (!matchesSearch) return false;
  //     }
      
  //     // Filtre par service
  //     if (this.selectedService && this.selectedService !== 'all') {
  //       if (annonce.serviceType !== this.selectedService) return false;
  //     }
      
  //     // Filtre par localisation
  //     if (this.selectedLocation) {
  //       if (!(annonce.location?.toLowerCase() || '').includes(this.selectedLocation.toLowerCase())) {
  //         return false;
  //       }
  //     }
      
  //     // Filtre par prix
  //     if (annonce.prix !== undefined && annonce.prix !== null) {
  //       if (this.minPrice && annonce.prix < this.minPrice) return false;
  //       if (this.maxPrice && annonce.prix > this.maxPrice) return false;
  //     }
      
  //     return true;
  //   });
    
  //   this.applySorting();
  //   this.currentPage = 1;
  //   this.calculatePagination();
  // }
  
  applySorting(): void {
    switch(this.sortBy) {
      case 'date':
        this.filteredAnnonces.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'price_asc':
        this.filteredAnnonces.sort((a, b) => (a.prix || 0) - (b.prix || 0));
        break;
      case 'price_desc':
        this.filteredAnnonces.sort((a, b) => (b.prix || 0) - (a.prix || 0));
        break;
      case 'views':
        this.filteredAnnonces.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
    }
  }
  
  updateCategoryCounts(): void {
    this.categories.forEach(category => {
      if (category.id === 'all') {
        category.count = this.annonces.length;
      } else {
        category.count = this.annonces.filter(a => a.serviceType === category.id).length;
      }
    });
  }
  
  calculatePagination(): void {
    this.totalPages = Math.ceil(this.filteredAnnonces.length / this.itemsPerPage);
  }
  
  // get paginatedAnnonces(): Annonce[] {
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;
  //   return this.filteredAnnonces.slice(startIndex, endIndex);
  // }
  
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  
  getPageNumbers(): number[] {
    const pages = [];
    const maxPagesToShow = 5;
    
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;
    
    if (endPage > this.totalPages) {
      endPage = this.totalPages;
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }
  
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedService = '';
    this.selectedLocation = '';
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.sortBy = 'date';
    this.filters = {};
    this.loadAnnonces();
  }
  
  viewAnnonceDetails(annonce: Annonce): void {
    this.router.navigate(['/annonces', annonce.uuid]);
  }
  // jdhfhf
  // Méthodes utilitaires pour le template
  getCategoryName(serviceType: string): string {
    const category = this.categories.find(c => c.id === serviceType);
    return category?.name || serviceType?.replace(/_/g, ' ') || 'Autre';
  }
  
  getServiceIcon(serviceType: string): string {
    const category = this.categories.find(c => c.id === serviceType);
    return category?.icon || 'bi-megaphone';
  }
  
  getServiceColor(serviceType: string): string {
    const category = this.categories.find(c => c.id === serviceType);
    return category?.color || 'primary';
  }
  
  formatPrice(prix?: number, currency: string = 'MAD'): string {
    if (prix === undefined || prix === null) return 'Prix sur demande';
    
    try {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currency
      }).format(prix);
    } catch (error) {
      return `${prix} ${currency}`;
    }
  }
  
  formatDate(dateString: string): string {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      return 'Date inconnue';
    }
  }
  
  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.searchSubject.complete();
  }

  // Dans votre composant TypeScript, ajoutez ces méthodes :

// Pour obtenir un temps relatif formaté
getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Hier';
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
  if (diffDays < 365) return `Il y a ${Math.floor(diffDays / 30)} mois`;
  return `Il y a ${Math.floor(diffDays / 365)} ans`;
}

// Pour formater le prix avec couleur
getPriceColor(prix: number): string {
  if (prix < 100) return 'text-success';
  if (prix < 500) return 'text-primary';
  if (prix < 1000) return 'text-warning';
  return 'text-danger';
}
getBadgeColor(serviceType: string): string {
  const colors: { [key: string]: string } = {
    'TRANSFERT_ARGENT': 'badge-transfert',
    'VOYAGE_GP': 'badge-voyage',
    'TRANSPORT_COLIS': 'badge-transport',
    'LOCATION': 'badge-location'
  };
  return colors[serviceType] || 'badge-secondary';
}



}