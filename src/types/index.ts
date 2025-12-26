export type ItemCategory = 'food' | 'drinks' | 'other';

export interface BringItem {
  id: string;
  name: string;
  category: ItemCategory;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  attending: boolean;
  guestCount: number;
  items: BringItem[];
  message?: string;
  createdAt: Date;
}

export interface PartyDetails {
  date: string;
  time: string;
  location: string;
  address: string;
  hostName: string;
}

