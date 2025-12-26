import { useState } from 'react';
import { motion } from 'framer-motion';
import { Guest, BringItem, ItemCategory } from '../types';

interface RSVPFormProps {
  onSubmit: (data: Omit<Guest, 'id' | 'createdAt'>) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export function RSVPForm({ onSubmit, onCancel, isLoading }: RSVPFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [items, setItems] = useState<BringItem[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<ItemCategory>('food');

  const addItem = () => {
    if (!newItemName.trim()) return;
    
    const newItem: BringItem = {
      id: crypto.randomUUID(),
      name: newItemName.trim(),
      category: newItemCategory,
    };
    
    setItems([...items, newItem]);
    setNewItemName('');
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await onSubmit({
      name,
      email,
      attending: true,
      guestCount,
      items,
      message: message || undefined,
    });
  };

  const categoryEmoji: Record<ItemCategory, string> = {
    food: '🍕',
    drinks: '🍺',
    other: '🎉',
  };

  return (
    <motion.form
      className="glass rounded-3xl p-6 md:p-8 text-left mt-8"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl md:text-3xl font-display text-gold">🏈 Join the Squad</h3>
        <button 
          type="button" 
          onClick={onCancel}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 
                     transition-colors flex items-center justify-center text-xl"
        >
          ✕
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-white/80">
            Your Name *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Josh Allen"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                       text-white placeholder-white/40 focus:outline-none focus:ring-2 
                       focus:ring-gold focus:border-transparent transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-white/80">
            Email *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="josh@bills.com"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                       text-white placeholder-white/40 focus:outline-none focus:ring-2 
                       focus:ring-gold focus:border-transparent transition-all"
          />
        </div>

        {/* Guest Count */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white/80">
            Total Guests (including you)
          </label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
              className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 
                         transition-colors text-2xl font-bold"
            >
              −
            </button>
            <span className="text-3xl font-display text-gold w-12 text-center">
              {guestCount}
            </span>
            <button
              type="button"
              onClick={() => setGuestCount(Math.min(10, guestCount + 1))}
              className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 
                         transition-colors text-2xl font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* What are you bringing? */}
        <div className="md:col-span-2 space-y-3">
          <label className="block text-sm font-medium text-white/80">
            What are you bringing?
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Buffalo wings, beer, etc."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addItem();
                }
              }}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                         text-white placeholder-white/40 focus:outline-none focus:ring-2 
                         focus:ring-gold focus:border-transparent transition-all"
            />
            <select
              value={newItemCategory}
              onChange={(e) => setNewItemCategory(e.target.value as ItemCategory)}
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                         text-white focus:outline-none focus:ring-2 focus:ring-gold 
                         focus:border-transparent transition-all cursor-pointer"
            >
              <option value="food" className="bg-field-dark">🍕 Food</option>
              <option value="drinks" className="bg-field-dark">🍺 Drinks</option>
              <option value="other" className="bg-field-dark">🎉 Other</option>
            </select>
            <button 
              type="button" 
              onClick={addItem}
              className="px-6 py-3 rounded-xl bg-gold/20 text-gold font-semibold 
                         hover:bg-gold/30 transition-colors"
            >
              + Add
            </button>
          </div>
          
          {items.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full 
                             bg-white/10 border border-white/20"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  layout
                >
                  <span>{categoryEmoji[item.category]}</span>
                  <span className="text-sm">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="w-5 h-5 rounded-full bg-white/20 hover:bg-red-500/50 
                               transition-colors text-xs flex items-center justify-center"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Message */}
        <div className="md:col-span-2 space-y-2">
          <label htmlFor="message" className="block text-sm font-medium text-white/80">
            Message (optional)
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Can't wait! Go team! 🏆"
            rows={3}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                       text-white placeholder-white/40 focus:outline-none focus:ring-2 
                       focus:ring-gold focus:border-transparent transition-all resize-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <button 
          type="button" 
          onClick={onCancel}
          className="flex-1 px-6 py-3 rounded-xl border border-white/20 
                     text-white/80 hover:bg-white/10 transition-colors font-medium"
        >
          Cancel
        </button>
        <motion.button
          type="submit"
          disabled={isLoading || !name || !email}
          className="flex-1 px-6 py-4 rounded-xl bg-gold-gradient text-field-dark 
                     font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed
                     flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? (
            <span className="animate-spin">⏳</span>
          ) : (
            <>
              <span>I'm In!</span>
              <span>🎉</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.form>
  );
}
