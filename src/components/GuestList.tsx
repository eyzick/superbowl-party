import { motion } from 'framer-motion';
import { Guest } from '../types';

interface GuestListProps {
  guests: Guest[];
}

export function GuestList({ guests }: GuestListProps) {
  const avatarColors = [
    'bg-coral',
    'bg-teal',
    'bg-gold',
    'bg-purple-500',
    'bg-pink-500',
    'bg-blue-500',
  ];

  return (
    <section className="py-12 px-4" id="guests">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-display text-gold mb-3">
            <span className="mr-2">👥</span> The Roster
          </h2>
          <p className="text-white/60">
            {guests.length} {guests.length === 1 ? 'person' : 'people'} on the team!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {guests.map((guest, index) => (
            <motion.div
              key={guest.id}
              className="glass rounded-2xl p-5 flex items-start gap-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              {/* Avatar */}
              <div className={`${avatarColors[index % avatarColors.length]} 
                              w-12 h-12 rounded-full flex items-center justify-center 
                              text-xl font-bold text-white shrink-0`}>
                {guest.name.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-white truncate">{guest.name}</h4>
                <div className="flex flex-wrap gap-2 mt-2 text-xs">
                  <span className="bg-white/10 px-2 py-1 rounded-full text-white/70">
                    👤 {guest.guestCount} {guest.guestCount > 1 ? 'guests' : 'guest'}
                  </span>
                  {guest.items.length > 0 && (
                    <span className="bg-white/10 px-2 py-1 rounded-full text-white/70">
                      📦 {guest.items.length} {guest.items.length > 1 ? 'items' : 'item'}
                    </span>
                  )}
                </div>
                {guest.message && (
                  <p className="mt-2 text-sm text-white/50 italic line-clamp-2">
                    "{guest.message}"
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
