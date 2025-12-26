import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from './components/Hero';
import { RSVPForm } from './components/RSVPForm';
import { GuestList } from './components/GuestList';
import { ItemsBoard } from './components/ItemsBoard';
import { Countdown } from './components/Countdown';
import { Footer } from './components/Footer';
import { useGuests } from './hooks/useGuests';
import { partyDetails } from './data/partyConfig';

function App() {
  const { guests, isLoading, addGuest, getItemsByCategory, getTotalAttendees } = useGuests();
  const [showRSVPForm, setShowRSVPForm] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  const handleRSVPSubmit = async (data: Parameters<typeof addGuest>[0]) => {
    await addGuest(data);
    setRsvpSuccess(true);
    setShowRSVPForm(false);
    setTimeout(() => setRsvpSuccess(false), 5000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="field-lines">
        {[...Array(11)].map((_, i) => (
          <div key={i} className="yard-line" style={{ top: `${i * 10}%` }} />
        ))}
      </div>

      <Hero partyDetails={partyDetails} />
      
      <Countdown targetDate={new Date('2026-02-08T17:00:00')} />

      <section className="py-8 px-4">
        <motion.div 
          className="max-w-4xl mx-auto grid grid-cols-3 gap-3 md:gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass rounded-2xl p-4 md:p-6 text-center">
            <span className="block text-3xl md:text-5xl font-display text-gold">{getTotalAttendees()}</span>
            <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Fans Attending</span>
          </div>
          <div className="glass rounded-2xl p-4 md:p-6 text-center">
            <span className="block text-3xl md:text-5xl font-display text-coral">{getItemsByCategory().food.length}</span>
            <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Food Items</span>
          </div>
          <div className="glass rounded-2xl p-4 md:p-6 text-center">
            <span className="block text-3xl md:text-5xl font-display text-teal">{getItemsByCategory().drinks.length}</span>
            <span className="text-xs md:text-sm text-white/70 uppercase tracking-wider">Drinks</span>
          </div>
        </motion.div>
      </section>

      <section className="py-12 px-4" id="rsvp">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display text-gold mb-8">
            <span className="mr-2">🎟️</span> Get Your Ticket
          </h2>
          
          <AnimatePresence mode="wait">
            {rsvpSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="glass rounded-3xl p-8 mb-8"
              >
                <span className="text-6xl block mb-4">🏆</span>
                <h3 className="text-2xl font-display text-gold mb-2">You're on the roster!</h3>
                <p className="text-white/70">See you on game day!</p>
              </motion.div>
            )}
          </AnimatePresence>

          {!showRSVPForm && !rsvpSuccess && (
            <motion.button
              className="bg-gold-gradient text-field-dark font-bold text-lg md:text-xl px-8 py-4 rounded-full 
                         shadow-lg hover:shadow-xl transition-shadow flex items-center gap-3 mx-auto"
              onClick={() => setShowRSVPForm(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl">🏈</span>
              RSVP Now
            </motion.button>
          )}

          <AnimatePresence>
            {showRSVPForm && (
              <RSVPForm
                onSubmit={handleRSVPSubmit}
                onCancel={() => setShowRSVPForm(false)}
                isLoading={isLoading}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <ItemsBoard itemsByCategory={getItemsByCategory()} />
      
      <GuestList guests={guests.filter(g => g.attending)} />

      <Footer partyDetails={partyDetails} />
    </div>
  );
}

export default App;
