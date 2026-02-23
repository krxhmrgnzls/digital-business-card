export interface SocialLink {
  platform: 'linkedin' | 'facebook' | 'x' | 'website' | 'other';
  url: string;
  label?: string;
}

export interface BusinessCard {
  id: string;
  cardName: string;
  displayName: string;
  jobTitle: string;
  company: string;
  email: string;
  phone: string;
  address?: string;
  shortBio?: string;
  socialLinks: SocialLink[];
  profileImageUrl?: string;
  theme: {
    accentColor: string;
    layout: 'compact' | 'modern' | 'minimal';
  };
  status: 'draft' | 'active';
  createdAt: string;
  updatedAt: string;
}

export type BusinessCardFormData = Omit<BusinessCard, 'id' | 'createdAt' | 'updatedAt' | 'status'>;
