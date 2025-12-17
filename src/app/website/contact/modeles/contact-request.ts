export interface ContactRequest {
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  city?: string;
  userType: string;
  subject: string;
  message: string;
  newsletter: boolean;
  contactCopy: boolean;
}

export interface ContactResponse {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  subject: string;
  createdAt: string;
}
