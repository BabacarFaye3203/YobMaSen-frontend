import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  shortAnswer: string;
  category: string;
  categoryId: string;
  tags: string[];
  views: number;
  helpful: number;
  unhelpful: number;
  feedback?: 'helpful' | 'unhelpful';
  related?: Array<{ label: string; url: string }>;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './faq.html'
})
export class Faq implements OnInit {
  searchQuery = '';
  activeCategory = 'all';
  helpfulCount = 0;
  communityCount = 156; // Nombre de Prestataire actives
  
  categories: Category[] = [
    {
      id: 'inscription',
      name: 'Inscription & Compte',
      icon: 'bi bi-person-badge',
      description: 'Création de compte, connexion, profil'
    },
    {
      id: 'communautes',
      name: 'Prestataire',
      icon: 'bi bi-people-fill',
      description: 'Création, gestion et adhésion aux Prestataire'
    },
    {
      id: 'annonces',
      name: 'Annonces & Services',
      icon: 'bi bi-megaphone',
      description: 'Publication et recherche d\'annonces'
    },
    {
      id: 'securite',
      name: 'Sécurité & Confiance',
      icon: 'bi bi-shield-check',
      description: 'Sécurité des transactions et profils vérifiés'
    },
    {
      id: 'paiement',
      name: 'Abonnements & Paiements',
      icon: 'bi bi-credit-card',
      description: 'Plans tarifaires et modes de paiement'
    },
    {
      id: 'technique',
      name: 'Support Technique',
      icon: 'bi bi-gear',
      description: 'Problèmes techniques et assistance'
    }
  ];

  faqs: FAQ[] = [
    {
      id: 1,
      question: 'Comment créer une Prestataire sur YobMaSen ?',
      answer: 'Pour créer une Prestataire :<br>1. Connectez-vous à votre compte<br>2. Allez dans "Mes Prestataire"<br>3. Cliquez sur "Créer une Prestataire"<br>4. Remplissez les informations : nom, description, ville, type de Prestataire<br>5. Choisissez un plan (gratuit ou premium)<br>6. Validez la création<br><br>Votre Prestataire sera visible après validation par nos modérateurs (sous 24h).',
      shortAnswer: 'Via votre compte, section "Mes Prestataire", en choisissant un plan adapté.',
      category: 'Prestataire',
      categoryId: 'communautes',
      tags: ['création', 'Prestataire', 'modération'],
      views: 1245,
      helpful: 89,
      unhelpful: 3,
      related: [
        { label: 'Guide création Prestataire', url: '/guides/communautes' },
        { label: 'Tarifs Prestataire', url: '/pricing' }
      ]
    },
    {
      id: 2,
      question: 'Comment publier une annonce de service ?',
      answer: 'Pour publier une annonce :<br>1. Connectez-vous<br>2. Cliquez sur "Publier une annonce"<br>3. Sélectionnez la catégorie (transfert, transport, vente, etc.)<br>4. Remplissez les détails du service<br>5. Définissez la visibilité (publique ou Prestataire uniquement)<br>6. Ajoutez des photos si nécessaire<br>7. Publiez<br><br>Les annonces sont gratuites pour les membres, avec des options de mise en avant disponibles.',
      shortAnswer: 'Connectez-vous et utilisez le bouton "Publier une annonce" en choisissant la catégorie appropriée.',
      category: 'Annonces & Services',
      categoryId: 'annonces',
      tags: ['publication', 'services', 'gratuit'],
      views: 987,
      helpful: 76,
      unhelpful: 2
    },
    {
      id: 3,
      question: 'Comment garantir la sécurité des transactions ?',
      answer: 'YobMaSen propose plusieurs niveaux de sécurité :<br><br><strong>Pour les membres :</strong><br>• Profils vérifiés avec badge "Vérifié"<br>• Système d\'avis et de notation<br>• Messagerie interne sécurisée<br>• Signalement des abus<br><br><strong>Pour les transactions :</strong><br>• Recommandation de paiement en main propre<br>• Conseils de prudence<br>• Support en cas de litige<br><br>Nous ne stockons pas d\'informations bancaires sensibles.',
      shortAnswer: 'Profils vérifiés, système d\'avis, messagerie sécurisée et conseils de sécurité.',
      category: 'Sécurité & Confiance',
      categoryId: 'securite',
      tags: ['sécurité', 'confiance', 'transactions'],
      views: 856,
      helpful: 92,
      unhelpful: 1
    },
    {
      id: 4,
      question: 'Quelle est la différence entre membre gratuit et Prestataire premium ?',
      answer: '<strong>Membre Gratuit :</strong><br>• Consultation des annonces<br>• Jusqu\'à 3 Prestataire<br>• 2 annonces mensuelles<br>• Contact basique<br><br><strong>Prestataire Premium (9,99€/mois) :</strong><br>• Création de Prestataire<br>• Jusqu\'à 500 membres<br>• Annonces illimitées<br>• Modération avancée<br>• Fil d\'actualités<br>• Statistiques de base<br><br><strong>Pro (19,99€/mois) :</strong><br>• Tous les avantages +<br>• Mise en avant des annonces<br>• Membres illimités<br>• Badge "Vérifié"<br>• Statistiques détaillées',
      shortAnswer: 'Gratuit : consultation limitée. Premium : création Prestataire avec outils de gestion. Pro : avantages étendus.',
      category: 'Abonnements & Paiements',
      categoryId: 'paiement',
      tags: ['tarifs', 'abonnement', 'comparaison'],
      views: 723,
      helpful: 68,
      unhelpful: 5
    },
    {
      id: 5,
      question: 'Comment signaler un profil ou une annonce suspecte ?',
      answer: 'Pour signaler un contenu :<br>1. Sur le profil ou l\'annonce concerné(e)<br>2. Cliquez sur les trois points (⋯)<br>3. Sélectionnez "Signaler"<br>4. Choisissez la raison du signalement<br>5. Ajoutez des détails si nécessaire<br>6. Envoyez le signalement<br><br>Notre équipe de modération traite les signalements sous 24h. Vous pouvez aussi contacter directement le support.',
      shortAnswer: 'Utilisez l\'option "Signaler" sur le profil ou l\'annonce, notre équipe intervient rapidement.',
      category: 'Sécurité & Confiance',
      categoryId: 'securite',
      tags: ['signalement', 'modération', 'sécurité'],
      views: 654,
      helpful: 71,
      unhelpful: 2
    },
    {
      id: 6,
      question: 'Comment trouver des services près de chez moi ?',
      answer: 'Plusieurs méthodes de recherche :<br><br><strong>Recherche géolocalisée :</strong><br>• Activez la géolocalisation<br>• Les annonces proches s\'affichent automatiquement<br><br><strong>Recherche par ville :</strong><br>• Utilisez le filtre "Ville"<br>• Sélectionnez votre ville ou celle recherchée<br><br><strong>Recherche par Prestataire :</strong><br>• Rejoignez une Prestataire locale<br>• Consultez les annonces de ses membres<br><br>Vous pouvez aussi utiliser les mots-clés et catégories.',
      shortAnswer: 'Géolocalisation, filtres par ville/Prestataire, ou recherche par mots-clés.',
      category: 'Annonces & Services',
      categoryId: 'annonces',
      tags: ['recherche', 'géolocalisation', 'filtres'],
      views: 598,
      helpful: 64,
      unhelpful: 3
    },
    {
      id: 7,
      question: 'Comment modifier mes informations personnelles ?',
      answer: 'Pour modifier vos informations :<br>1. Connectez-vous<br>2. Allez dans "Mon Profil"<br>3. Cliquez sur "Modifier le profil"<br>4. Mettez à jour les champs souhaités<br>5. Sauvegardez les modifications<br><br><strong>Informations modifiables :</strong><br>• Photo de profil<br>• Nom et prénom<br>• Ville de résidence<br>• Numéro de téléphone<br>• Préférences de notifications<br><br>Certaines informations (email) nécessitent une vérification.',
      shortAnswer: 'Dans "Mon Profil", section "Modifier le profil".',
      category: 'Inscription & Compte',
      categoryId: 'inscription',
      tags: ['profil', 'modification', 'compte'],
      views: 542,
      helpful: 59,
      unhelpful: 1
    },
    {
      id: 8,
      question: 'Comment contacter un annonceur ?',
      answer: 'Pour contacter un annonceur :<br>1. Sur l\'annonce qui vous intéresse<br>2. Cliquez sur "Contacter"<br>3. Utilisez la messagerie interne sécurisée<br>4. Échangez les détails nécessaires<br><br><strong>Conseils :</strong><br>• Soyez clair sur votre demande<br>• Discutez des modalités (prix, lieu, etc.)<br>• Évitez de partager des informations sensibles<br>• Préférez les rencontres dans des lieux publics<br><br>Le système de messagerie préserve votre confidentialité.',
      shortAnswer: 'Bouton "Contacter" sur l\'annonce, messagerie interne sécurisée.',
      category: 'Annonces & Services',
      categoryId: 'annonces',
      tags: ['contact', 'messagerie', 'annonceurs'],
      views: 487,
      helpful: 53,
      unhelpful: 2
    },
    {
      id: 9,
      question: 'Quels modes de paiement sont acceptés ?',
      answer: 'Pour les abonnements Prestataire :<br>• Carte bancaire (Visa, Mastercard)<br>• PayPal<br>• Orange Money (Sénégal)<br>• Wave (Sénégal)<br>• Carte rechargeable prépayée<br><br><strong>Pour les services entre membres :</strong><br>Nous ne gérons pas directement les paiements entre membres. Nous recommandons :<br>• Paiement en main propre<br>• Services de transfert d\'argent fiables<br>• Éviter les virements à l\'avance à des inconnus<br><br>Consultez nos conseils de sécurité.',
      shortAnswer: 'Abonnements : cartes, PayPal, mobile money. Services entre membres : recommandations de sécurité.',
      category: 'Abonnements & Paiements',
      categoryId: 'paiement',
      tags: ['paiement', 'abonnement', 'sécurité'],
      views: 432,
      helpful: 48,
      unhelpful: 4
    },
    {
      id: 10,
      question: 'Comment supprimer mon compte ?',
      answer: 'Pour supprimer votre compte :<br>1. Connectez-vous<br>2. Allez dans "Paramètres du compte"<br>3. Descendez jusqu\'à "Supprimer le compte"<br>4. Confirmez votre mot de passe<br>5. Lisez les conséquences<br>6. Confirmez la suppression<br><br><strong>Conséquences :</strong><br>• Toutes vos données seront supprimées<br>• Vos annonces seront retirées<br>• Vous serez retiré des Prestataire<br>• L\'action est irréversible<br><br>Vous pouvez aussi désactiver temporairement votre compte.',
      shortAnswer: 'Dans "Paramètres du compte", section "Supprimer le compte" (irréversible).',
      category: 'Inscription & Compte',
      categoryId: 'inscription',
      tags: ['compte', 'suppression', 'paramètres'],
      views: 389,
      helpful: 42,
      unhelpful: 2
    }
  ];

  filteredFAQs: FAQ[] = [];
  popularFAQs: FAQ[] = [];

  ngOnInit() {
    this.filteredFAQs = [...this.faqs];
    this.popularFAQs = [...this.faqs]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);
    this.calculateHelpfulCount();
  }

  filterFAQs() {
    if (!this.searchQuery.trim()) {
      this.filteredFAQs = this.activeCategory === 'all' 
        ? [...this.faqs] 
        : this.faqs.filter(faq => faq.categoryId === this.activeCategory);
      return;
    }

    const query = this.searchQuery.toLowerCase().trim();
    this.filteredFAQs = this.faqs.filter(faq => 
      (faq.question.toLowerCase().includes(query) ||
       faq.answer.toLowerCase().includes(query) ||
       faq.tags.some(tag => tag.toLowerCase().includes(query))) &&
      (this.activeCategory === 'all' || faq.categoryId === this.activeCategory)
    );
  }

  filterByCategory(categoryId: string) {
    this.activeCategory = categoryId;
    if (categoryId === 'all') {
      this.filteredFAQs = [...this.faqs];
    } else {
      this.filteredFAQs = this.faqs.filter(faq => faq.categoryId === categoryId);
    }
    this.searchQuery = '';
  }

  getCategoryCount(categoryId: string): number {
    return this.faqs.filter(faq => faq.categoryId === categoryId).length;
  }

  markHelpful(faqId: number) {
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

  markUnhelpful(faqId: number) {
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

  calculateHelpfulCount() {
    this.helpfulCount = this.faqs.reduce((sum, faq) => sum + faq.helpful, 0);
  }

  clearSearch() {
    this.searchQuery = '';
    this.filterByCategory('all');
  }

  copyToClipboard(faq: FAQ) {
    const text = `Question: ${faq.question}\n\nRéponse: ${faq.answer.replace(/<br>/g, '\n').replace(/<[^>]*>/g, '')}`;
    navigator.clipboard.writeText(text).then(() => {
      // Vous pouvez ajouter une notification toast ici
      alert('Réponse copiée dans le presse-papier !');
    });
  }

  scrollToFaq(faqId: number) {
    // Implémentation du scroll vers la FAQ spécifique
    const element = document.getElementById(`faqCollapse${faqId - 1}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Ouvrir l'accordéon si fermé
      const button = document.querySelector(`[data-bs-target="#faqCollapse${faqId - 1}"]`);
      if (button && !button.classList.contains('collapsed')) {
        (button as HTMLElement).click();
      }
    }
  }
}