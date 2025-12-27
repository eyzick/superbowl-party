import { motion } from 'framer-motion';
import { PartyDetails } from '../types';
import confetti from 'canvas-confetti';

interface HeroProps {
  partyDetails: PartyDetails;
}

export function Hero({ partyDetails }: HeroProps) {
  const triggerConfetti = () => {
    const colors = ['#FFD700', '#1a472a', '#8B4513', '#FF6B35'];
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    });
  };

  return (
    <header className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-field-dark via-field to-field-dark opacity-50" />
      
      {/* Goalpost decorations */}
      <div className="absolute top-0 left-8 md:left-16 w-1 h-32 bg-gold/30 rounded-b-full" />
      <div className="absolute top-0 left-8 md:left-16 w-16 h-1 bg-gold/30 rounded-r-full" />
      <div className="absolute top-0 right-8 md:right-16 w-1 h-32 bg-gold/30 rounded-b-full" />
      <div className="absolute top-0 right-8 md:right-16 w-16 h-1 bg-gold/30 rounded-l-full" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Year Badge */}
        <motion.div
          className="inline-block mb-6"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <div className="bg-gold-gradient text-field-dark font-display text-xl md:text-2xl 
                          px-6 py-2 rounded-full shadow-lg animate-pulse-glow">
            2026
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display leading-none mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="block text-6xl md:text-8xl lg:text-9xl text-white tracking-tight">
            SUPER BOWL
          </span>
          <span className="block text-7xl md:text-9xl lg:text-[10rem] text-gold text-shadow-glow">
            PARTY
          </span>
        </motion.h1>

        {/* Party Details */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="glass rounded-full px-5 py-3 flex items-center gap-2">
            <span className="text-xl">📅</span>
            <span className="font-medium">{partyDetails.date}</span>
          </div>
          <div className="glass rounded-full px-5 py-3 flex items-center gap-2">
            <span className="text-xl">⏰</span>
            <span className="font-medium">{partyDetails.time}</span>
          </div>
          <div className="glass rounded-full px-5 py-3 flex items-center gap-2">
            <span className="text-xl">📍</span>
            <span className="font-medium">{partyDetails.location}</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <motion.a
            href="#countdown"
            onClick={triggerConfetti}
            className="inline-flex items-center gap-3 bg-gold-gradient text-field-dark 
                       font-bold text-lg md:text-xl px-8 py-4 rounded-full shadow-lg
                       hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Join the Party</span>
            <span className="text-2xl">→</span>
          </motion.a>
        </motion.div>

        {/* Floating Football */}
        <motion.div
          className="absolute -right-4 md:right-10 top-1/4 text-6xl md:text-8xl"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🏈
        </motion.div>
      </div>
    </header>
  );
}
