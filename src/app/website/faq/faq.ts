// faq.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface FAQ {
  id: number;
  category: string;
  categoryId: string;
  question: string;
  answer: string;
  shortAnswer: string;
  tags: string[];
  views: number;
  helpful: number;
  unhelpful: number;
  feedback?: 'helpful' | 'unhelpful';
  related?: { label: string; url: string }[];
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './faq.html',
  styleUrls: ['./faq.css']
})
export class Faq implements OnInit {
  // Données FAQ
  faqs: FAQ[] = [];
  filteredFAQs: FAQ[] = [];
  popularFAQs: FAQ[] = [];
  
  // Catégories
  categories: Category[] = [
    { 
      id: 'general', 
      name: 'Général', 
      description: 'Questions générales sur Planium',
      icon: 'bi bi-house'
    },
    { 
      id: 'account', 
      name: 'Compte', 
      description: 'Gestion de compte et sécurité',
      icon: 'bi bi-person'
    },
    { 
      id: 'billing', 
      name: 'Facturation', 
      description: 'Paiements et abonnements',
      icon: 'bi bi-credit-card'
    },
    { 
      id: 'features', 
      name: 'Fonctionnalités', 
      description: 'Utilisation des fonctionnalités',
      icon: 'bi bi-gear'
    },
    { 
      id: 'integration', 
      name: 'Intégrations', 
      description: 'API et connexions externes',
      icon: 'bi bi-plug'
    },
    { 
      id: 'technical', 
      name: 'Technique', 
      description: 'Support technique et dépannage',
      icon: 'bi bi-tools'
    }
  ];

  // État
  searchQuery = '';
  activeCategory = 'all';
  helpfulCount = 0;

  ngOnInit(): void {
    this.loadFAQs();
    this.filteredFAQs = [...this.faqs];
    this.updatePopularFAQs();
    this.calculateHelpfulCount();
  }

  // Charger les données FAQ
  loadFAQs(): void {
    this.faqs = [
      {
        id: 1,
        category: 'Général',
        categoryId: 'general',
        question: 'Qu\'est-ce que Planium ?',
        answer: `
          <p><strong>Planium</strong> est une plateforme SaaS complète pour la gestion des plans d'abonnement.</p>
          <p>Nous offrons :</p>
          <ul>
            <li>Gestion des abonnements et facturation récurrente</li>
            <li>Analytics détaillés et rapports personnalisés</li>
            <li>Portail client self-service</li>
            <li>Intégrations avec les principaux outils de paiement</li>
            <li>API complète pour les développeurs</li>
          </ul>
          <p>Notre mission est de simplifier la gestion des revenus récurrents pour les entreprises de toutes tailles.</p>
        `,
        shortAnswer: 'Plateforme de gestion des abonnements avec facturation automatisée et analytics.',
        tags: ['présentation', 'fonctionnalités', 'bienvenue'],
        views: 1245,
        helpful: 89,
        unhelpful: 5,
        related: [
          { label: 'Page d\'accueil', url: '/' },
          { label: 'Fonctionnalités', url: '/features' }
        ]
      },
      {
        id: 2,
        category: 'Compte',
        categoryId: 'account',
        question: 'Comment créer un compte ?',
        answer: `
          <p>Pour créer un compte Planium :</p>
          <ol>
            <li>Rendez-vous sur la <a href="/register">page d'inscription</a></li>
            <li>Remplissez le formulaire avec vos informations</li>
            <li>Confirmez votre adresse email via le lien envoyé</li>
            <li>Connectez-vous et configurez votre compte</li>
          </ol>
          <p><strong>Remarque :</strong> L'essai gratuit de 14 jours commence immédiatement après la confirmation.</p>
        `,
        shortAnswer: 'Inscrivez-vous via notre formulaire et confirmez votre email.',
        tags: ['inscription', 'compte', 'démarrage'],
        views: 987,
        helpful: 76,
        unhelpful: 3,
        related: [
          { label: 'S\'inscrire', url: '/register' },
          { label: 'Tarifs', url: '/pricing' }
        ]
      },
      {
        id: 3,
        category: 'Facturation',
        categoryId: 'billing',
        question: 'Quels modes de paiement acceptez-vous ?',
        answer: `
          <p>Nous acceptons les modes de paiement suivants :</p>
          <ul>
            <li><strong>Carte de crédit :</strong> Visa, Mastercard, American Express</li>
            <li><strong>Prélèvement bancaire :</strong> SEPA (Zone Euro)</li>
            <li><strong>PayPal :</strong> Pour les paiements internationaux</li>
            <li><strong>Stripe :</strong> Pour les paiements sécurisés</li>
          </ul>
          <p><strong>Important :</strong> Les paiements sont sécurisés et cryptés. Nous ne stockons jamais vos données bancaires.</p>
        `,
        shortAnswer: 'Cartes bancaires, prélèvements SEPA, PayPal et Stripe.',
        tags: ['paiement', 'carte', 'sécurité'],
        views: 856,
        helpful: 92,
        unhelpful: 2
      },
      {
        id: 4,
        category: 'Fonctionnalités',
        categoryId: 'features',
        question: 'Comment configurer des plans d\'abonnement ?',
        answer: `
          <p>Configuration des plans d'abonnement :</p>
          <ol>
            <li>Accédez à la section "Plans" dans votre tableau de bord</li>
            <li>Cliquez sur "Créer un nouveau plan"</li>
            <li>Définissez :
              <ul>
                <li>Nom et description du plan</li>
                <li>Prix (mensuel/annuel)</li>
                <li>Période d'essai gratuit (optionnel)</li>
                <li>Fonctionnalités incluses</li>
                <li>Limites d'utilisation</li>
              </ul>
            </li>
            <li>Sauvegardez et activez le plan</li>
          </ol>
          <p><strong>Astuce :</strong> Vous pouvez créer jusqu'à 10 plans différents dans l'offre Pro.</p>
        `,
        shortAnswer: 'Via le tableau de bord, créez et personnalisez vos plans en quelques clics.',
        tags: ['plans', 'configuration', 'tableau de bord'],
        views: 743,
        helpful: 81,
        unhelpful: 4
      },
      {
        id: 5,
        category: 'Technique',
        categoryId: 'technical',
        question: 'Comment fonctionne l\'API Planium ?',
        answer: `
          <p>Notre API REST permet d'intégrer Planium à vos systèmes :</p>
          <pre><code>// Exemple de création d'un client
POST /api/v1/customers
{
  "email": "client@example.com",
  "name": "John Doe",
  "plan": "pro_monthly"
}</code></pre>
          <p><strong>Documentation :</strong> Consultez notre <a href="/api-docs">documentation complète</a>.</p>
          <p><strong>Limites :</strong> L'API est disponible à partir du plan Pro avec 10 000 requêtes/mois.</p>
        `,
        shortAnswer: 'API REST complète pour l\'intégration avec vos systèmes.',
        tags: ['api', 'développement', 'intégration'],
        views: 512,
        helpful: 45,
        unhelpful: 8,
        related: [
          { label: 'Documentation API', url: '/api-docs' },
          { label: 'Exemples d\'intégration', url: '/integrations' }
        ]
      },
      {
        id: 6,
        category: 'Facturation',
        categoryId: 'billing',
        question: 'Puis-je changer de plan à tout moment ?',
        answer: `
          <p><strong>Oui</strong>, vous pouvez changer de plan à tout moment :</p>
          <ul>
            <li>Les changements sont appliqués immédiatement</li>
            <li>Le prorata est calculé automatiquement</li>
            <li>Aucune interruption de service</li>
            <li>Historique complet des changements</li>
          </ul>
          <p><strong>Procédure :</strong></p>
          <ol>
            <li>Allez dans "Paramètres de facturation"</li>
            <li>Sélectionnez "Changer de plan"</li>
            <li>Choisissez le nouveau plan</li>
            <li>Confirmez le changement</li>
          </ol>
        `,
        shortAnswer: 'Oui, avec prorata automatique et sans interruption.',
        tags: ['migration', 'plans', 'facturation'],
        views: 698,
        helpful: 67,
        unhelpful: 6
      },
      {
        id: 7,
        category: 'Compte',
        categoryId: 'account',
        question: 'Comment réinitialiser mon mot de passe ?',
        answer: `
          <p>Pour réinitialiser votre mot de passe :</p>
          <ol>
            <li>Allez sur la <a href="/login">page de connexion</a></li>
            <li>Cliquez sur "Mot de passe oublié ?"</li>
            <li>Entrez votre adresse email</li>
            <li>Suivez le lien dans l'email reçu</li>
            <li>Créez un nouveau mot de passe</li>
          </ol>
          <p><strong>Sécurité :</strong> Le lien de réinitialisation expire après 1 heure.</p>
          <p><strong>Problème ?</strong> Contactez notre support si vous ne recevez pas l'email.</p>
        `,
        shortAnswer: 'Via le lien "Mot de passe oublié" sur la page de connexion.',
        tags: ['sécurité', 'connexion', 'mot de passe'],
        views: 432,
        helpful: 38,
        unhelpful: 2
      },
      {
        id: 8,
        category: 'Intégrations',
        categoryId: 'integration',
        question: 'Quelles sont les intégrations disponibles ?',
        answer: `
          <p>Planium s'intègre avec :</p>
          <div class="row">
            <div class="col-md-6">
              <h6>Outils de paiement</h6>
              <ul>
                <li>Stripe</li>
                <li>PayPal</li>
                <li>Mollie</li>
              </ul>
            </div>
            <div class="col-md-6">
              <h6>CRM & Marketing</h6>
              <ul>
                <li>HubSpot</li>
                <li>Mailchimp</li>
                <li>Zapier</li>
              </ul>
            </div>
          </div>
          <p><strong>Configuration :</strong> Accédez à "Intégrations" dans votre tableau de bord.</p>
        `,
        shortAnswer: 'Stripe, PayPal, HubSpot, Mailchimp, Zapier et plus encore.',
        tags: ['intégrations', 'stripe', 'paypal', 'zapier'],
        views: 567,
        helpful: 49,
        unhelpful: 3
      }
    ];
  }

  // Filtrer par recherche
  filterFAQs(): void {
    if (!this.searchQuery.trim()) {
      this.filteredFAQs = this.filterByCategoryInternal(this.activeCategory);
      return;
    }

    const query = this.searchQuery.toLowerCase().trim();
    this.filteredFAQs = this.faqs.filter(faq =>
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.tags.some(tag => tag.toLowerCase().includes(query)) ||
      faq.category.toLowerCase().includes(query)
    );
  }

  // Filtrer par catégorie
  filterByCategory(categoryId: string): void {
    this.activeCategory = categoryId;
    this.searchQuery = '';
    this.filteredFAQs = this.filterByCategoryInternal(categoryId);
  }

  private filterByCategoryInternal(categoryId: string): FAQ[] {
    if (categoryId === 'all') {
      return [...this.faqs];
    }
    return this.faqs.filter(faq => faq.categoryId === categoryId);
  }

  // Effacer la recherche
  clearSearch(): void {
    this.searchQuery = '';
    this.filteredFAQs = this.filterByCategoryInternal(this.activeCategory);
  }

  // Mettre à jour les FAQ populaires
  updatePopularFAQs(): void {
    this.popularFAQs = [...this.faqs]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3)
      .map(faq => ({
        ...faq,
        shortAnswer: faq.shortAnswer.substring(0, 100) + '...'
      }));
  }

  // Compter le nombre de FAQ par catégorie
  getCategoryCount(categoryId: string): number {
    return this.faqs.filter(faq => faq.categoryId === categoryId).length;
  }

  // Marquer comme utile
  markHelpful(faqId: number): void {
    const faq = this.faqs.find(f => f.id === faqId);
    if (faq) {
      if (faq.feedback === 'helpful') {
        faq.feedback = undefined;
        faq.helpful--;
      } else {
        if (faq.feedback === 'unhelpful') faq.unhelpful--;
        faq.feedback = 'helpful';
        faq.helpful++;
      }
      this.calculateHelpfulCount();
    }
  }

  // Marquer comme inutile
  markUnhelpful(faqId: number): void {
    const faq = this.faqs.find(f => f.id === faqId);
    if (faq) {
      if (faq.feedback === 'unhelpful') {
        faq.feedback = undefined;
        faq.unhelpful--;
      } else {
        if (faq.feedback === 'helpful') faq.helpful--;
        faq.feedback = 'unhelpful';
        faq.unhelpful++;
      }
      this.calculateHelpfulCount();
    }
  }

  // Calculer le nombre total de réponses utiles
  calculateHelpfulCount(): void {
    this.helpfulCount = this.faqs.reduce((sum, faq) => sum + faq.helpful, 0);
  }

  // Copier dans le presse-papier
  async copyToClipboard(faq: FAQ): Promise<void> {
    const text = `Question: ${faq.question}\n\nRéponse: ${faq.shortAnswer}\n\nSource: Planium FAQ`;
    
    try {
      await navigator.clipboard.writeText(text);
      
      // Animation de feedback
      const button = document.querySelector(`[data-faq-id="${faq.id}"]`) as HTMLElement;
      if (button) {
        button.classList.add('copied');
        setTimeout(() => button.classList.remove('copied'), 300);
      }
      
      // Notification (vous pourriez utiliser un toast dans une vraie app)
      console.log('Copié dans le presse-papier !');
    } catch (err) {
      console.error('Erreur lors de la copie :', err);
    }
  }

  // Faire défiler vers une FAQ spécifique
  scrollToFaq(faqId: number): void {
    const element = document.getElementById(`faqCollapse${faqId - 1}`);
    if (element) {
      // Ouvrir l'accordéon
      const button = document.querySelector(`[data-bs-target="#faqCollapse${faqId - 1}"]`) as HTMLElement;
      if (button && button.classList.contains('collapsed')) {
        button.click();
      }
      
      // Faire défiler
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }

  // Simuler l'incrémentation des vues
  incrementViews(faqId: number): void {
    const faq = this.faqs.find(f => f.id === faqId);
    if (faq) {
      faq.views++;
      this.updatePopularFAQs();
    }
  }
}