export interface Project {
  id: string;
  title: string;
  category: 'saas' | 'crm' | 'ecommerce' | 'booking' | 'realestate';
  description: string;
  tags: string[];
  color: string;
  accentColor: string;
  client: string;
  year: string;
  featured: boolean;
  image?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Stats {
  totalProjects: number;
  categories: Record<string, number>;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const CATEGORIES = [
  { key: 'all', label: 'All Projects' },
  { key: 'saas', label: 'SaaS' },
  { key: 'crm', label: 'CRM' },
  { key: 'ecommerce', label: 'E-commerce' },
  { key: 'booking', label: 'Booking' },
  { key: 'realestate', label: 'Real Estate' }
];
