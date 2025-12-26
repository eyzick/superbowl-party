import { createClient } from '@supabase/supabase-js';
import { Guest, BringItem } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Check your .env file.');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

// Database types (matching the SQL schema)
export interface DbGuest {
  id: string;
  name: string;
  email: string;
  attending: boolean;
  guest_count: number;
  items: BringItem[];
  message: string | null;
  created_at: string;
  updated_at: string;
}

// Convert database record to app Guest type
export function dbToGuest(dbGuest: DbGuest): Guest {
  return {
    id: dbGuest.id,
    name: dbGuest.name,
    email: dbGuest.email,
    attending: dbGuest.attending,
    guestCount: dbGuest.guest_count,
    items: dbGuest.items || [],
    message: dbGuest.message || undefined,
    createdAt: new Date(dbGuest.created_at),
  };
}

// Convert app Guest type to database insert format
export function guestToDbInsert(guest: Omit<Guest, 'id' | 'createdAt'>) {
  return {
    name: guest.name,
    email: guest.email,
    attending: guest.attending,
    guest_count: guest.guestCount,
    items: guest.items,
    message: guest.message || null,
  };
}

