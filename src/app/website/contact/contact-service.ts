import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactRequest, ContactResponse } from './modeles/contact-request';
import { environment } from '../../shared/environment/environment';


@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private readonly API_URL = environment.baseUrl + '/contact';

  constructor(private http: HttpClient) {}

  send(message: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(this.API_URL, message);
  }

  getAll(): Observable<ContactResponse[]> {
    return this.http.get<ContactResponse[]>(this.API_URL);
  }

  getById(id: string): Observable<ContactResponse> {
    return this.http.get<ContactResponse>(`${this.API_URL}/${id}`);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
