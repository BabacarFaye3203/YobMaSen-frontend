// contact.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface ContactFormData {
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  priority: string;
  newsletter: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = '/api/contact';

  constructor(private http: HttpClient) {}

  // Envoyer un message de contact
  sendMessage(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/send`, formData);
  }

  // Vérifier le statut du support
  getSupportStatus(): Observable<{ online: boolean; waitTime: number }> {
    return this.http.get<{ online: boolean; waitTime: number }>(`${this.apiUrl}/status`);
  }

  // Envoyer un fichier
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/upload`, formData);
  }
}