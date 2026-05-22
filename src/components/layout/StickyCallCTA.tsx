'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { defaultSEO } from '@/lib/seo';

export default function StickyCallCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling down 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 w-full z-45 md:hidden p-3 bg-forest-charcoal/95 backdrop-blur-md border-t border-forest-deep/30 shadow-2xl flex items-center justify-between gap-3"
        >
          <a
            href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
            className="flex-1 flex items-center justify-center gap-2 bg-forest-deep text-sand-light font-bold py-3 px-4 rounded-xl border border-forest-deep/30 text-sm active:scale-95 transition-transform"
          >
            <Phone className="h-4 w-4 text-amber-gold animate-bounce" />
            <span>Call Now</span>
          </a>
          <Link
            href="/contact"
            className="flex-1 flex items-center justify-center gap-2 bg-gold-gradient text-white font-bold py-3 px-4 rounded-xl text-sm active:scale-95 transition-transform text-center"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Service</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
