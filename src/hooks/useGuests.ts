import { useState, useCallback, useEffect } from 'react';
import { Guest, BringItem } from '../types';
import { supabase, dbToGuest, guestToDbInsert, DbGuest } from '../lib/supabase';

export function useGuests() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGuests = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('guests')
        .select('*')
        .eq('attending', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGuests((data as DbGuest[]).map(dbToGuest));
    } catch (err) {
      console.error('Error fetching guests:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch guests');
    }
  }, []);

  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);

  useEffect(() => {
    const channel = supabase
      .channel('guests-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'guests' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newGuest = dbToGuest(payload.new as DbGuest);
            setGuests(prev => {
              // Avoid duplicate if already added optimistically
              if (prev.some(g => g.id === newGuest.id)) return prev;
              return [newGuest, ...prev];
            });
          } else if (payload.eventType === 'UPDATE') {
            const updatedGuest = dbToGuest(payload.new as DbGuest);
            setGuests(prev => prev.map(g => g.id === updatedGuest.id ? updatedGuest : g));
          } else if (payload.eventType === 'DELETE') {
            const deletedId = (payload.old as DbGuest).id;
            setGuests(prev => prev.filter(g => g.id !== deletedId));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addGuest = useCallback(async (guestData: Omit<Guest, 'id' | 'createdAt'>) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from('guests')
        .insert(guestToDbInsert(guestData))
        .select()
        .single();

      if (error) throw error;
      
      const newGuest = dbToGuest(data as DbGuest);
      
      // Immediately add to state so user sees themselves right away
      setGuests(prev => {
        // Avoid duplicate if real-time already added it
        if (prev.some(g => g.id === newGuest.id)) return prev;
        return [newGuest, ...prev];
      });
      
      setIsLoading(false);
      return newGuest;
    } catch (err) {
      console.error('Error adding guest:', err);
      setError(err instanceof Error ? err.message : 'Failed to add guest');
      setIsLoading(false);
      throw err;
    }
  }, []);

  const getItemsByCategory = useCallback(() => {
    const allItems: { item: BringItem; guestName: string }[] = [];
    guests.forEach((guest) => {
      if (guest.attending) {
        guest.items.forEach((item) => {
          allItems.push({ item, guestName: guest.name });
        });
      }
    });

    return {
      food: allItems.filter((i) => i.item.category === 'food'),
      drinks: allItems.filter((i) => i.item.category === 'drinks'),
      other: allItems.filter((i) => i.item.category === 'other'),
    };
  }, [guests]);

  const getTotalAttendees = useCallback(() => {
    return guests.filter((g) => g.attending).reduce((sum, g) => sum + g.guestCount, 0);
  }, [guests]);

  return {
    guests,
    isLoading,
    error,
    addGuest,
    getItemsByCategory,
    getTotalAttendees,
    refetch: fetchGuests,
  };
}
