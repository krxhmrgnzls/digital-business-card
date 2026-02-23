import { BusinessCard, BusinessCardFormData } from '@/types/business-card';

const STORAGE_KEY = 'digital-business-cards';

// Seed data for initial load
const seedCards: BusinessCard[] = [
  {
    id: '1',
    cardName: 'Dale Cunanan - Sales',
    displayName: 'Dale Cunanan',
    jobTitle: 'Sales Manager',
    company: 'FilPass Inc.',
    email: 'dale.cunanan@filpass.com',
    phone: '+63 917 123 4567',
    address: 'BGC, Taguig City, Metro Manila',
    shortBio: 'Experienced sales professional specializing in blockchain credential solutions.',
    socialLinks: [
      { platform: 'linkedin', url: 'https://linkedin.com/in/dalecunanan' },
      { platform: 'website', url: 'https://filpass.com' },
    ],
    profileImageUrl: '',
    theme: { accentColor: '#4F46E5', layout: 'modern' },
    status: 'active',
    createdAt: '2026-01-15T08:00:00Z',
    updatedAt: '2026-02-10T10:30:00Z',
  },
  {
    id: '2',
    cardName: 'Maria Santos - Dev Team',
    displayName: 'Maria Santos',
    jobTitle: 'Frontend Developer',
    company: 'FilPass Inc.',
    email: 'maria.santos@filpass.com',
    phone: '+63 918 765 4321',
    address: '',
    shortBio: 'React & TypeScript developer building the next generation of credential platforms.',
    socialLinks: [
      { platform: 'linkedin', url: 'https://linkedin.com/in/mariasantos' },
      { platform: 'x', url: 'https://x.com/mariasantos_dev' },
      { platform: 'facebook', url: 'https://facebook.com/maria.santos' },
    ],
    profileImageUrl: '',
    theme: { accentColor: '#0EA5E9', layout: 'compact' },
    status: 'draft',
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-02-18T14:00:00Z',
  },
  {
    id: '3',
    cardName: 'Juan Reyes - Operations',
    displayName: 'Juan Reyes',
    jobTitle: 'Operations Lead',
    company: 'FilPass Inc.',
    email: 'juan.reyes@filpass.com',
    phone: '+63 919 555 7890',
    address: 'Makati City, Metro Manila',
    shortBio: '',
    socialLinks: [
      { platform: 'linkedin', url: 'https://linkedin.com/in/juanreyes' },
    ],
    profileImageUrl: '',
    theme: { accentColor: '#10B981', layout: 'minimal' },
    status: 'active',
    createdAt: '2026-01-20T11:00:00Z',
    updatedAt: '2026-02-15T09:15:00Z',
  },
];

// Helper: Load cards from localStorage
function loadCards(): BusinessCard[] {
  if (typeof window === 'undefined') return seedCards;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedCards));
    return seedCards;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return seedCards;
  }
}

// Helper: Save cards to localStorage
function saveCards(cards: BusinessCard[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

// Helper: Generate unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

// --- Mock API Functions ---

/** Get all business cards */
export function getCards(): BusinessCard[] {
  return loadCards();
}

/** Get a single business card by ID */
export function getCardById(id: string): BusinessCard | undefined {
  const cards = loadCards();
  return cards.find((card) => card.id === id);
}

/** Create a new business card */
export function createCard(payload: BusinessCardFormData): BusinessCard {
  const cards = loadCards();
  const now = new Date().toISOString();

  const newCard: BusinessCard = {
    ...payload,
    id: generateId(),
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };

  cards.push(newCard);
  saveCards(cards);
  return newCard;
}

/** Update an existing business card */
export function updateCard(id: string, payload: Partial<BusinessCardFormData>): BusinessCard | undefined {
  const cards = loadCards();
  const index = cards.findIndex((card) => card.id === id);

  if (index === -1) return undefined;

  cards[index] = {
    ...cards[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  saveCards(cards);
  return cards[index];
}

/** Delete a business card */
export function deleteCard(id: string): boolean {
  const cards = loadCards();
  const filtered = cards.filter((card) => card.id !== id);

  if (filtered.length === cards.length) return false;

  saveCards(filtered);
  return true;
}

/** Toggle card status between draft and active */
export function toggleCardStatus(id: string): BusinessCard | undefined {
  const cards = loadCards();
  const index = cards.findIndex((card) => card.id === id);

  if (index === -1) return undefined;

  cards[index].status = cards[index].status === 'active' ? 'draft' : 'active';
  cards[index].updatedAt = new Date().toISOString();

  saveCards(cards);
  return cards[index];
}
