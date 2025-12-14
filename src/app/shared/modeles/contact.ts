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