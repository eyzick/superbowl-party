import { motion } from 'framer-motion';
import { PartyDetails } from '../types';

interface FooterProps {
  partyDetails: PartyDetails;
}

export function Footer({ partyDetails }: FooterProps) {
  return (
    <footer className="bg-black/30 mt-12">
      <motion.div
        className="max-w-4xl mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-5xl">🏈</span>
          <p className="font-display text-2xl text-gold mt-2">Super Bowl Party 2025</p>
        </div>

        {/* Details Grid */}
        <div className="grid sm:grid-cols-3 gap-6 text-center mb-8">
          <div>
            <h4 className="text-gold font-display text-lg mb-2">📍 Location</h4>
            <p className="text-white/70">{partyDetails.location}</p>
          </div>

          <div>
            <h4 className="text-gold font-display text-lg mb-2">📅 When</h4>
            <p className="text-white/70">{partyDetails.date}</p>
            <p className="text-white/50 text-sm">Time:{partyDetails.time}</p>
          </div>

          <div>
            <h4 className="text-gold font-display text-lg mb-2">🎉 Host</h4>
            <p className="text-white/70">{partyDetails.hostName}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mb-8">
          <motion.a
            href="#rsvp"
            className="inline-flex items-center gap-2 bg-gold/20 text-gold 
                       font-bold px-6 py-3 rounded-full hover:bg-gold/30 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RSVP Now 🏈
          </motion.a>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/40 text-sm">
            Made by Isaac
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
