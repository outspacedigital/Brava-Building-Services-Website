export interface ServiceItem {
  id: string;
  title: string;
  category: 'maintenance' | 'building' | 'interiors' | 'exteriors' | 'emergency';
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  keyBenefits: string[];
  typicalTurnaround: string;
  startingPriceHint: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Maintenance' | 'Refurbishments';
  location: string;
  completionDate: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  serviceUsed: string;
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  propertyType: 'Residential' | 'Commercial' | 'Industrial';
  serviceRequired: string;
  urgency: 'Standard' | 'Urgent (Within 48h)' | 'Emergency (Immediate)';
  description: string;
  preferredContact: 'Phone' | 'Email' | 'WhatsApp';
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  message: string;
}

export interface ReviewFormData {
  name: string;
  location: string;
  rating: number;
  serviceUsed: string;
  comment: string;
}
