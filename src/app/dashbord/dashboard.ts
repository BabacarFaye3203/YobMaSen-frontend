// dashboard.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/services/auth/auth-service';
// import { DashboardService } from '../services/dashboard-service';
import { Subscription, interval } from 'rxjs';

interface DashboardStats {
  mrr: number;
  mrrGrowth: number;
  activeCustomers: number;
  customerGrowth: number;
  newCustomers: number;
  retentionRate: number;
  retentionChange: number;
  arpu: number;
  arpuGrowth: number;
  churnRate: number;
  ltv: number;
  ltvMonths: number;
}

interface PlanDistribution {
  name: string;
  customers: number;
  percentage: number;
  revenue: number;
  color: string;
}

interface Activity {
  id: number;
  icon: string;
  description: string;
  time: string;
  amount?: number;
}

interface Notification {
  id: number;
  icon: string;
  message: string;
  time: string;
  read: boolean;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, OnDestroy {
  // États
  sidebarCollapsed = false;
  loading = true;
  revenuePeriod: 'month' | 'quarter' | 'year' = 'month';
  
  // Utilisateur actuel
  currentUser: User | null = null;
  
  // Statistiques
  stats: DashboardStats = {
    mrr: 24580,
    mrrGrowth: 12.5,
    activeCustomers: 1248,
    customerGrowth: 8.2,
    newCustomers: 42,
    retentionRate: 94.7,
    retentionChange: 2.1,
    arpu: 19.68,
    arpuGrowth: 4.2,
    churnRate: 3.8,
    ltv: 456.20,
    ltvMonths: 23
  };
  
  // Distribution des plans
  planDistribution: PlanDistribution[] = [
    { name: 'Starter', customers: 420, percentage: 34, revenue: 12180, color: '#4361ee' },
    { name: 'Pro', customers: 620, percentage: 50, revenue: 48980, color: '#4cc9f0' },
    { name: 'Enterprise', customers: 208, percentage: 16, revenue: 83200, color: '#3a0ca3' }
  ];
  
  // Activités récentes
  recentActivities: Activity[] = [
    { id: 1, icon: 'bi bi-person-plus', description: 'Nouveau client: TechStartup Inc.', time: 'Il y a 5 min', amount: 299 },
    { id: 2, icon: 'bi bi-arrow-up-circle', description: 'Mise à niveau vers Pro: Digital Agency', time: 'Il y a 12 min', amount: 500 },
    { id: 3, icon: 'bi bi-credit-card', description: 'Paiement reçu: Marketing Pro', time: 'Il y a 1h', amount: 799 },
    { id: 4, icon: 'bi bi-chat-left-text', description: 'Ticket support résolu #4582', time: 'Il y a 2h' },
    { id: 5, icon: 'bi bi-graph-up', description: 'Rapport mensuel généré', time: 'Il y a 3h' }
  ];
  
  // Notifications
  notifications: Notification[] = [
    { id: 1, icon: 'bi bi-credit-card', message: 'Paiement échoué: Startup XYZ', time: '10 min', read: false },
    { id: 2, icon: 'bi bi-person-check', message: 'Nouvelle inscription confirmée', time: '25 min', read: false },
    { id: 3, icon: 'bi bi-graph-up', message: 'MRR a augmenté de 2.5%', time: '1h', read: true },
    { id: 4, icon: 'bi bi-shield-check', message: 'Sécurité: Connexion depuis un nouvel appareil', time: '2h', read: true },
    { id: 5, icon: 'bi bi-calendar-check', message: 'Rapport hebdomadaire prêt', time: '4h', read: true }
  ];
  
  // Statistiques supplémentaires
  subscriptionStats = { active: 1248, pending: 12, cancelled: 45 };
  customerStats = { total: 1248, active: 1180, trial: 68 };
  billingStats = { pending: 12, overdue: 3, collected: 24580 };
  integrationStats = { active: 8, available: 15 };
  supportStats = { open: 5, pending: 3, closed: 42 };
  
  // Timestamps
  lastUpdate = new Date();
  currentYear = new Date().getFullYear();
  
  // Compteurs
  unreadNotifications = this.notifications.filter(n => !n.read).length;
  
  // Souscriptions
  private refreshSubscription?: Subscription;
  
  constructor(
    private authService: AuthService,
    // private dashboardService: DashboardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadDashboardData();
    this.startAutoRefresh();
  }

  ngOnDestroy(): void {
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  // Charger les données utilisateur
  loadUserData(): void {
    const user = this.authService.getUser();
    if (user) {
      this.currentUser = {
        id: user.id || 1,
        name: user.name || user.email?.split('@')[0] || 'Utilisateur',
        email: user.email || 'user@example.com',
        role: user.role || 'admin'
      };
    } else {
      // Données par défaut pour le développement
      this.currentUser = {
        id: 1,
        name: 'Alexandre Martin',
        email: 'admin@planium.com',
        role: 'admin'
      };
    }
  }

  // Charger les données du dashboard
  loadDashboardData(): void {
    this.loading = true;
    
    // En production, utilisez:
    // this.dashboardService.getStats().subscribe({
    //   next: (stats) => {
    //     this.stats = stats;
    //     this.loading = false;
    //   },
    //   error: (error) => {
    //     console.error('Erreur lors du chargement des stats:', error);
    //     this.loading = false;
    //   }
    // });

    // Simulation
    setTimeout(() => {
      this.loading = false;
      this.lastUpdate = new Date();
    }, 1000);
  }

  // Démarrer l'auto-rafraîchissement
  startAutoRefresh(): void {
    this.refreshSubscription = interval(30000).subscribe(() => {
      this.refreshData();
    });
  }

  // Basculer la sidebar
  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  // Rafraîchir les données
  refreshData(): void {
    console.log('Rafraîchissement des données...');
    this.loadDashboardData();
  }

  // Exporter les données
  exportData(): void {
    // Simulation d'export
    console.log('Export des données...');
    
    // En production, utilisez:
    // this.dashboardService.exportData().subscribe({
    //   next: (blob) => {
    //     const url = window.URL.createObjectURL(blob);
    //     const a = document.createElement('a');
    //     a.href = url;
    //     a.download = `planium-dashboard-${new Date().toISOString().split('T')[0]}.csv`;
    //     a.click();
    //     window.URL.revokeObjectURL(url);
    //   }
    // });

    alert('Export des données démarré. En production, cela téléchargerait un fichier CSV.');
  }

  // Déconnexion
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Formatage des devises
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }

  // Obtenir l'avatar de l'utilisateur
  getUserAvatar(): string {
    if (this.currentUser?.avatar) {
      return this.currentUser.avatar;
    }
    
    // Générer un avatar aléatoire
    const seed = this.currentUser?.name || 'user';
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;
  }

  // Créer un nouveau plan
  createNewPlan(): void {
    console.log('Création d\'un nouveau plan...');
    this.router.navigate(['/subscriptions/new']);
  }

  // Ajouter un nouveau client
  addNewCustomer(): void {
    console.log('Ajout d\'un nouveau client...');
    this.router.navigate(['/customers/new']);
  }

  // Générer un rapport
  generateReport(): void {
    console.log('Génération de rapport...');
    
    // Simulation
    alert('Génération du rapport démarrée. Vous recevrez un email lorsqu\'il sera prêt.');
  }

  // Envoyer une newsletter
  sendNewsletter(): void {
    console.log('Envoi de newsletter...');
    this.router.navigate(['/marketing/newsletter']);
  }

  // Ouvrir les paramètres
  openSettings(): void {
    console.log('Ouverture des paramètres...');
    this.router.navigate(['/settings']);
  }

  // Afficher la facturation
  showBilling(): void {
    console.log('Navigation vers la facturation...');
    this.router.navigate(['/billing']);
  }

  // Mettre à niveau le plan
  upgradePlan(): void {
    console.log('Mise à niveau du plan...');
    window.open('/pricing', '_blank');
  }

  // Définir la période des revenus
  setRevenuePeriod(period: 'month' | 'quarter' | 'year'): void {
    this.revenuePeriod = period;
    
    // Recharger les données pour la période sélectionnée
    console.log(`Chargement des données pour la période: ${period}`);
    // this.loadRevenueData(period);
  }

  // Marquer toutes les notifications comme lues
  markAllAsRead(): void {
    this.notifications.forEach(notification => notification.read = true);
    this.unreadNotifications = 0;
  }

  // Méthode utilitaire pour Math
  get Math() {
    return Math;
  }

  // Gestion des clics sur les notifications
  onNotificationClick(notification: Notification): void {
    if (!notification.read) {
      notification.read = true;
      this.unreadNotifications--;
    }
    
    // Action en fonction du type de notification
    switch (notification.icon) {
      case 'bi bi-credit-card':
        this.router.navigate(['/billing']);
        break;
      case 'bi bi-person-check':
        this.router.navigate(['/customers']);
        break;
      case 'bi bi-graph-up':
        this.router.navigate(['/analytics']);
        break;
    }
  }
}