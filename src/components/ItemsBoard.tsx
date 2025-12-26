import { motion } from 'framer-motion';
import { BringItem } from '../types';

interface ItemsBoardProps {
  itemsByCategory: {
    food: { item: BringItem; guestName: string }[];
    drinks: { item: BringItem; guestName: string }[];
    other: { item: BringItem; guestName: string }[];
  };
}

export function ItemsBoard({ itemsByCategory }: ItemsBoardProps) {
  const categories = [
    { key: 'food' as const, emoji: '🍕', title: 'Food', color: 'bg-coral', textColor: 'text-coral' },
    { key: 'drinks' as const, emoji: '🍺', title: 'Drinks', color: 'bg-teal', textColor: 'text-teal' },
    { key: 'other' as const, emoji: '🎉', title: 'Other', color: 'bg-gold', textColor: 'text-gold' },
  ];

  return (
    <section className="py-12 px-4" id="items">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-display text-gold mb-3">
            <span className="mr-2">📋</span> What's Coming
          </h2>
          <p className="text-white/60">See what everyone's bringing to the party!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              className="glass rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className={`${category.color} p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{category.emoji}</span>
                  <h3 className="font-display text-2xl text-white">{category.title}</h3>
                </div>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">
                  {itemsByCategory[category.key].length}
                </span>
              </div>

              {/* Items List */}
              <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
                {itemsByCategory[category.key].length === 0 ? (
                  <p className="text-white/40 text-center py-4 italic">
                    Nothing yet - be the first!
                  </p>
                ) : (
                  itemsByCategory[category.key].map(({ item, guestName }, index) => (
                    <motion.div
                      key={item.id}
                      className="bg-white/5 hover:bg-white/10 rounded-xl p-3 
                                 transition-colors cursor-default"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                    >
                      <p className="font-medium text-white">{item.name}</p>
                      <p className={`text-sm ${category.textColor} opacity-80`}>
                        by {guestName}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
