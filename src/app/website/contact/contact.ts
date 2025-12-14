// contact.component.ts
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

interface Priority {
  value: string;
  label: string;
  icon: string;
}

interface ContactChannel {
  title: string;
  description: string;
  icon: string;
  action: () => void;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  
  // Formulaires
  contactForm!: FormGroup;
  submitted = false;
  loading = false;
  formStatus: 'success' | 'error' | '' = '';
  
  // Fichiers sélectionnés
  selectedFiles: File[] = [];
  maxFileSize = 10 * 1024 * 1024; // 10MB
  
  // Priorités
  priorities: Priority[] = [
    { value: 'low', label: 'Basse', icon: 'bi bi-arrow-down' },
    { value: 'normal', label: 'Normale', icon: 'bi bi-dash' },
    { value: 'high', label: 'Haute', icon: 'bi bi-arrow-up' },
    { value: 'urgent', label: 'Urgente', icon: 'bi bi-exclamation-triangle' }
  ];
  
  // Canaux de contact
  contactChannels: ContactChannel[] = [
    {
      title: 'Chat en direct',
      description: 'Discussion instantanée avec notre équipe de support',
      icon: 'bi bi-chat-dots',
      action: () => this.openLiveChat()
    },
    {
      title: 'Email',
      description: 'Réponse garantie dans les 24 heures',
      icon: 'bi bi-envelope',
      action: () => this.composeEmail()
    },
    {
      title: 'Téléphone',
      description: 'Support téléphonique du lundi au vendredi',
      icon: 'bi bi-telephone',
      action: () => this.callSupport()
    },
    {
      title: 'Centre d\'aide',
      description: 'Trouvez des réponses rapides dans notre base de connaissances',
      icon: 'bi bi-question-circle',
      action: () => this.openHelpCenter()
    }
  ];

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  // Initialiser le formulaire
  initForm(): void {
    this.contactForm = this.formBuilder.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/)]],
      company: [''],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(1000)]],
      priority: ['normal'],
      newsletter: [true],
      contactCopy: [false]
    });
  }

  // Getter pour faciliter l'accès aux contrôles
  get f() {
    return this.contactForm.controls;
  }

  // Soumettre le formulaire
  onSubmit(): void {
    this.submitted = true;
    this.formStatus = '';

    // Arrêter si le formulaire est invalide
    if (this.contactForm.invalid) {
      // Faire défiler jusqu'au premier champ en erreur
      const firstError = Object.keys(this.f).find(key => this.f[key].errors);
      if (firstError) {
        const element = document.getElementById(firstError);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    this.loading = true;

    // Préparer les données pour l'API
    const formData = new FormData();
    
    // Ajouter les données du formulaire
    Object.keys(this.contactForm.value).forEach(key => {
      formData.append(key, this.contactForm.value[key]);
    });

    // Ajouter les fichiers
    this.selectedFiles.forEach(file => {
      formData.append('attachments', file, file.name);
    });

    // Simulation d'envoi d'email
    setTimeout(() => {
      // En production, utilisez:
      // this.contactService.sendMessage(formData).subscribe({
      //   next: () => {
      //     this.formStatus = 'success';
      //     this.loading = false;
      //     this.contactForm.reset();
      //     this.selectedFiles = [];
      //     this.submitted = false;
      //   },
      //   error: () => {
      //     this.formStatus = 'error';
      //     this.loading = false;
      //   }
      // });

      // Simulation
      console.log('Données du formulaire:', this.contactForm.value);
      console.log('Fichiers:', this.selectedFiles);

      // Simuler un succès
      this.formStatus = 'success';
      this.loading = false;
      
      // Réinitialiser le formulaire
      this.contactForm.reset({
        priority: 'normal',
        newsletter: true,
        contactCopy: false
      });
      this.selectedFiles = [];
      this.submitted = false;

      // Faire défiler vers le haut pour voir le message de succès
      setTimeout(() => {
        const formSection = document.getElementById('contact-form');
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);

    }, 2000);
  }

  // Gestion des fichiers
  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Vérifier la taille du fichier
      if (file.size > this.maxFileSize) {
        alert(`Le fichier "${file.name}" dépasse la taille maximale de 10MB`);
        continue;
      }
      
      // Vérifier le type de fichier
      const allowedTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'application/pdf',
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        alert(`Le type de fichier "${file.name}" n'est pas autorisé`);
        continue;
      }
      
      this.selectedFiles.push(file);
    }
    
    // Réinitialiser l'input file
    this.fileInput.nativeElement.value = '';
  }

  // Supprimer un fichier
  removeFile(file: File): void {
    this.selectedFiles = this.selectedFiles.filter(f => f !== file);
  }

  // Formater la taille du fichier
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Ouvrir le chat en direct
  openLiveChat(): void {
    this.loading = true;
    
    // Simulation d'ouverture de chat
    setTimeout(() => {
      console.log('Ouverture du chat en direct...');
      // En production, intégrez avec votre solution de chat (Intercom, Drift, etc.)
      
      // Message d'exemple
      alert('Chat en direct disponible dans la version complète. En production, cette fonctionnalité serait intégrée avec Intercom ou une solution similaire.');
      
      this.loading = false;
    }, 500);
  }

  // Composer un email
  composeEmail(): void {
    const email = 'support@planium.com';
    const subject = 'Contact depuis le site web Planium';
    const body = `Bonjour Planium,\n\nJe souhaite vous contacter concernant...\n\nCordialement,`;
    
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  // Appeler le support
  callSupport(): void {
    const phoneNumber = '+33123456789';
    
    // Vérifier si on est sur mobile
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      // Sur desktop, afficher le numéro
      alert(`Numéro de support: ${phoneNumber}\n\nHoraires: Lundi-Vendredi 9h-18h (CET)`);
    }
  }

  // Ouvrir le centre d'aide
  openHelpCenter(): void {
    // Navigation vers la page FAQ
    window.location.href = '/faq';
  }

  // Ouvrir Google Maps
  openGoogleMaps(): void {
    const address = '123 Avenue des Champs-Élysées, 75008 Paris, France';
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, '_blank');
  }

  // Partager sur les réseaux sociaux
  shareOnSocial(platform: string): void {
    const url = window.location.href;
    const text = 'Contactez Planium - Support client exceptionnel pour la gestion de vos abonnements';
    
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
      case 'instagram':
        shareUrl = `https://instagram.com/planium`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.contactForm.reset({
      priority: 'normal',
      newsletter: true,
      contactCopy: false
    });
    this.selectedFiles = [];
    this.submitted = false;
    this.formStatus = '';
  }

  // Copier les coordonnées
  copyContactInfo(type: string): void {
    let text = '';
    
    switch (type) {
      case 'email':
        text = 'support@planium.com';
        break;
      case 'phone':
        text = '+33 1 23 45 67 89';
        break;
      case 'address':
        text = 'Planium SAS, 123 Avenue des Champs-Élysées, 75008 Paris, France';
        break;
    }
    
    navigator.clipboard.writeText(text).then(() => {
      // Afficher une notification
      const toast = document.createElement('div');
      toast.className = 'alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3';
      toast.style.zIndex = '9999';
      toast.innerHTML = `<i class="bi bi-check-circle me-2"></i> ${type} copié dans le presse-papier`;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 3000);
    });
  }

  // Vérifier la disponibilité du support
  isSupportAvailable(): boolean {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    
    // Lundi-Vendredi 9h-18h CET
    return day >= 1 && day <= 5 && hour >= 9 && hour < 18;
  }

  // Obtenir le statut du support
  getSupportStatus(): { online: boolean; message: string } {
    const isAvailable = this.isSupportAvailable();
    
    return {
      online: isAvailable,
      message: isAvailable 
        ? 'En ligne - Réponse sous 1 heure' 
        : 'Hors ligne - Réponse sous 24 heures'
    };
  }
}