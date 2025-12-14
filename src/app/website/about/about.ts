// about.component.ts
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements OnInit, AfterViewInit {
  
  // Données de l'équipe
  teamMembers = [
    {
      name: 'Alexandre Martin',
      role: 'CEO & Co-fondateur',
      description: '15 ans d\'expérience en SaaS. Passionné par l\'innovation et l\'expérience utilisateur.',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Sophie Dubois',
      role: 'CTO & Co-fondatrice',
      description: 'Expert en architecture cloud. Ancienne ingénieure chez Google.',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Thomas Leroy',
      role: 'CPO & Co-fondateur',
      description: 'Spécialiste en UX/UI. A conçu des produits pour 50M+ d\'utilisateurs.',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Marie Laurent',
      role: 'Head of Customer Success',
      description: '10 ans d\'expérience en support client SaaS. Passionnée par la satisfaction client.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: '#'
      }
    }
  ];

  // Données de la timeline
  timeline = [
    {
      year: '2018',
      title: 'La naissance d\'une idée',
      description: 'Fondée par trois entrepreneurs frustrés par la complexité des solutions de gestion d\'abonnements existantes.',
      badges: ['Idée originale', 'Recherche marché']
    },
    {
      year: '2019',
      title: 'Lancement de la MVP',
      description: 'Première version lancée avec 50 entreprises pionnières. Les retours utilisateurs ont façonné le développement.',
      badges: ['100 premiers clients', 'Version 1.0']
    },
    {
      year: '2020',
      title: 'Croissance exponentielle',
      description: 'Expansion à l\'international avec plus de 500 clients dans 30 pays.',
      badges: ['+500% croissance', 'API complète']
    },
    {
      year: '2023',
      title: 'Leader du marché',
      description: 'Reconnaissance comme l\'une des meilleures solutions SaaS de gestion d\'abonnements.',
      badges: ['Prix d\'excellence', '1,500+ clients']
    }
  ];

  // Valeurs de l'entreprise
  values = [
    {
      title: 'Simplicité avant tout',
      description: 'Nous croyons que les meilleures solutions sont les plus simples. Chaque fonctionnalité est conçue pour être intuitive.',
      icon: 'bi-person-check',
      badges: ['UX optimisée', 'Interface intuitive']
    },
    {
      title: 'Confiance et sécurité',
      description: 'La sécurité de vos données est notre priorité absolue. Nous utilisons les meilleures pratiques du secteur.',
      icon: 'bi-shield-check',
      badges: ['GDPR compliant', 'Cryptage AES-256']
    },
    {
      title: 'Support exceptionnel',
      description: 'Notre équipe de support est disponible 24h/24 et 7j/7. Nous mesurons notre succès à la réussite de nos clients.',
      icon: 'bi-people',
      badges: ['98% de satisfaction', 'Réponse sous 1h']
    }
  ];

  // Statistiques
  statistics = [
    { number: '1,500+', label: 'Entreprises', description: 'De startups à grandes entreprises dans 45+ pays' },
    { number: '98%', label: 'Satisfaction client', description: 'Taux de satisfaction mesuré trimestriellement' },
    { number: '99.9%', label: 'Disponibilité', description: 'Uptime garanti avec SLA de niveau entreprise' },
    { number: '4.9/5', label: 'Note moyenne', description: 'Sur les principales plateformes de review' }
  ];

  // Distribution des clients
  clientDistribution = [
    { category: 'Startups', percentage: 45, color: 'primary' },
    { category: 'PME', percentage: 35, color: 'success' },
    { category: 'Grandes entreprises', percentage: 20, color: 'warning' }
  ];

  // Secteurs d'activité
  sectors = [
    { name: 'SaaS', icon: 'bi-laptop', color: 'primary' },
    { name: 'E-commerce', icon: 'bi-cart', color: 'success' },
    { name: 'Tech', icon: 'bi-cpu', color: 'warning' },
    { name: 'Santé', icon: 'bi-heart-pulse', color: 'danger' },
    { name: 'Éducation', icon: 'bi-book', color: 'info' },
    { name: 'Média', icon: 'bi-megaphone', color: 'secondary' }
  ];

  constructor() {}

  ngOnInit(): void {
    // Initialisation des données
    console.log('Page About chargée');
  }

  ngAfterViewInit(): void {
    // Ajouter des animations après le chargement de la vue
    this.initAnimations();
  }

  // Initialiser les animations
  initAnimations(): void {
    // Observer pour les animations au scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-on-scroll');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.timeline-item, .value-card, .team-card, .stat-card');
    animatedElements.forEach(element => observer.observe(element));
  }

  // Générer l'URL de l'avatar
  getAvatarUrl(name: string): string {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;
  }

  // Obtenir la classe de couleur
  getColorClass(color: string): string {
    const colorMap: { [key: string]: string } = {
      'primary': 'bg-primary',
      'success': 'bg-success',
      'warning': 'bg-warning',
      'danger': 'bg-danger',
      'info': 'bg-info',
      'secondary': 'bg-secondary'
    };
    return colorMap[color] || 'bg-primary';
  }

  // Faire défiler vers une section
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Partager sur les réseaux sociaux
  shareOnSocial(platform: string): void {
    const url = window.location.href;
    const title = 'Découvrez Planium - Gestion des abonnements SaaS';
    const text = 'Simplifiez la gestion de vos abonnements avec Planium. Plateforme intuitive et puissante.';

    let shareUrl = '';
    
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }

  // Télécharger le media kit
  downloadMediaKit(): void {
    // Simuler le téléchargement
    console.log('Téléchargement du media kit...');
    // En production, rediriger vers un fichier PDF réel
    // window.open('/assets/media-kit.pdf', '_blank');
    
    // Pour l'exemple, afficher un message
    alert('Le media kit sera téléchargé. En production, cela ouvrirait un PDF.');
  }

  // Voir les offres d'emploi
  viewJobOpenings(): void {
    console.log('Navigation vers la page carrières');
    // En production, utiliser router.navigate
  }
}