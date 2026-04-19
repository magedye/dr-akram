import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  subtitleClassName?: string;
  titleClassName?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  centered, 
  className,
  subtitleClassName,
  titleClassName
}) => {
  return (
    <div className={cn('mb-12 lg:mb-16 max-w-2xl', centered && 'mx-auto text-center', className)}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={cn("text-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block", subtitleClassName)}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={cn("text-3xl lg:text-4xl text-white font-extrabold leading-tight", titleClassName)}
      >
        {title}
      </motion.h2>
    </div>
  );
};
