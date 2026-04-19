import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface SpecialtyCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  delay?: number;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ title, description, Icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="medical-card p-8 group border border-gold/10 hover:border-gold/30 bg-black-accent rounded-3xl"
    >
      <div className="w-14 h-14 bg-gold/5 text-gold rounded-2xl flex items-center justify-center mb-6 border border-gold/10 group-hover:bg-gold group-hover:text-black transition-all duration-500">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
        {description}
      </p>
    </motion.div>
  );
};
