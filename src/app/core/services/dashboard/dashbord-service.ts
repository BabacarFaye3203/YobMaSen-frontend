// dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { DashboardStats, RevenueDataPoint } from '../../../shared/modeles/dashbord';



@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = '/api/dashboard';

  constructor(private http: HttpClient) {}

  // Obtenir les statistiques du dashboard
  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`).pipe(
      catchError(() => {
        // Retourner des données simulées en cas d'erreur
        return of({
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
        });
      })
    );
  }

  // Obtenir les données de revenus
  getRevenueData(period: 'month' | 'quarter' | 'year'): Observable<RevenueDataPoint[]> {
    return this.http.get<RevenueDataPoint[]>(`${this.apiUrl}/revenue?period=${period}`).pipe(
      catchError(() => {
        // Données simulées
        const data: RevenueDataPoint[] = [];
        const today = new Date();
        
        for (let i = 0; i < 30; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          
          data.push({
            date: date.toISOString().split('T')[0],
            revenue: Math.random() * 1000 + 2000,
            customers: Math.floor(Math.random() * 100) + 1000
          });
        }
        
        return of(data.reverse());
      })
    );
  }

  // Obtenir la distribution des plans
  getPlanDistribution(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/plan-distribution`).pipe(
      catchError(() => {
        return of([
          { name: 'Starter', customers: 420, percentage: 34, revenue: 12180, color: '#4361ee' },
          { name: 'Pro', customers: 620, percentage: 50, revenue: 48980, color: '#4cc9f0' },
          { name: 'Enterprise', customers: 208, percentage: 16, revenue: 83200, color: '#3a0ca3' }
        ]);
      })
    );
  }

  // Obtenir les activités récentes
  getRecentActivities(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/activities`).pipe(
      catchError(() => {
        return of([
          { id: 1, icon: 'bi bi-person-plus', description: 'Nouveau client: TechStartup Inc.', time: 'Il y a 5 min', amount: 299 },
          { id: 2, icon: 'bi bi-arrow-up-circle', description: 'Mise à niveau vers Pro: Digital Agency', time: 'Il y a 12 min', amount: 500 },
          { id: 3, icon: 'bi bi-credit-card', description: 'Paiement reçu: Marketing Pro', time: 'Il y a 1h', amount: 799 },
          { id: 4, icon: 'bi bi-chat-left-text', description: 'Ticket support résolu #4582', time: 'Il y a 2h' },
          { id: 5, icon: 'bi bi-graph-up', description: 'Rapport mensuel généré', time: 'Il y a 3h' }
        ]);
      })
    );
  }

  // Obtenir les notifications
  getNotifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/notifications`).pipe(
      catchError(() => {
        return of([
          { id: 1, icon: 'bi bi-credit-card', message: 'Paiement échoué: Startup XYZ', time: '10 min', read: false },
          { id: 2, icon: 'bi bi-person-check', message: 'Nouvelle inscription confirmée', time: '25 min', read: false },
          { id: 3, icon: 'bi bi-graph-up', message: 'MRR a augmenté de 2.5%', time: '1h', read: true },
          { id: 4, icon: 'bi bi-shield-check', message: 'Sécurité: Connexion depuis un nouvel appareil', time: '2h', read: true },
          { id: 5, icon: 'bi bi-calendar-check', message: 'Rapport hebdomadaire prêt', time: '4h', read: true }
        ]);
      })
    );
  }

  // Exporter les données
  exportData(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export`, {
      responseType: 'blob'
    }).pipe(
      catchError(() => {
        // Simuler un blob vide
        return of(new Blob(['Exported data'], { type: 'text/csv' }));
      })
    );
  }

  // Marquer les notifications comme lues
  markNotificationsAsRead(notificationIds: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/notifications/mark-read`, { ids: notificationIds });
  }
}