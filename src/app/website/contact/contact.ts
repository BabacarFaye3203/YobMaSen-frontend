import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ContactRequest } from './modeles/contact-request';
import { ContactService } from './contact-service';

interface Priority {
  value: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './contact.html'
})
export class Contact implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  
  contactForm!: FormGroup;
  submitted = false;
  loading = false;
  formStatus = '';
  selectedFiles: File[] = [];

  priorities: Priority[] = [
    { value: 'low', label: 'Basse', icon: 'bi bi-arrow-down' },
    { value: 'normal', label: 'Normale', icon: 'bi bi-arrow-right' },
    { value: 'high', label: 'Haute', icon: 'bi bi-arrow-up' },
    { value: 'urgent', label: 'Urgente', icon: 'bi bi-exclamation-triangle' }
  ];

  constructor(private fb: FormBuilder, private contactService: ContactService) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.contactForm = this.fb.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[+]?[0-9\s\-\(\)]{10,}$/)]],
      city: [''],
      userType: ['', [Validators.required]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(20)]],
      newsletter: [true],
      contactCopy: [true]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

onSubmit() {
  this.submitted = true;

  if (this.contactForm.invalid) {
    return;
  }

  this.loading = true;

  const payload: ContactRequest = this.contactForm.value;

  this.contactService.send(payload).subscribe({
    next: () => {
      this.formStatus = 'success';
      this.loading = false;
      this.submitted = false;
      this.contactForm.reset({
        newsletter: true,
        contactCopy: true
      });
      this.selectedFiles = [];
    },
    error: () => {
      this.formStatus = 'error';
      this.loading = false;
    }
  });
}

  onFileSelected(event: any) {
    const files = event.target.files;
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Vérifier la taille
      if (file.size > maxSize) {
        alert(`Le fichier ${file.name} dépasse la taille maximale de 5MB`);
        continue;
      }
      
      // Vérifier le type
      if (!allowedTypes.includes(file.type)) {
        alert(`Le format ${file.type} n'est pas accepté pour le fichier ${file.name}`);
        continue;
      }
      
      this.selectedFiles.push(file);
    }
    
    // Réinitialiser l'input file
    this.fileInput.nativeElement.value = '';
  }

  removeFile(file: File) {
    this.selectedFiles = this.selectedFiles.filter(f => f !== file);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  openWhatsApp() {
    const phoneNumber = '212619336478'; // Numéro Sénégal
    const message = "Bonjour, j'ai besoin d'aide concernant YobMaSen";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  openWhatsAppGroup() {
    const groupLink = 'https://chat.whatsapp.com/EXEMPLEGROUPE'; // Lien du groupe
    window.open(groupLink, '_blank');
  }

  composeEmail() {
    const email = 'support@yobmasen.com';
    const subject = 'Demande de support - YobMaSen';
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  }

  shareOnSocial(platform: string) {
    let url = '';
    const text = 'Découvrez YobMaSen, la plateforme communautaire pour la diaspora !';
    
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}`;
        break;
      case 'instagram':
        url = 'https://www.instagram.com/yobmasen/';
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent(text)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.origin)}`;
        break;
    }
    
    if (url) {
      window.open(url, '_blank');
    }
  }
}