import React from 'react';
import { ShieldAlert, PhoneCall, Award, Users2, Landmark, CheckSquare } from 'lucide-react';

const trustItems = [
  {
    icon: CheckSquare,
    title: 'Licensed & Insured',
    desc: 'Full Ohio state compliance',
  },
  {
    icon: PhoneCall,
    title: 'Emergency Service',
    desc: 'Available when you need us',
  },
  {
    icon: Landmark,
    title: 'Financing Available',
    desc: 'Comfort now, pay over time',
  },
  {
    icon: Award,
    title: '1-Yr Labor Warranty',
    desc: 'Guaranteed craftsmanship',
  },
  {
    icon: Users2,
    title: 'Family Owned',
    desc: 'Local small-town service',
  },
  {
    icon: Award,
    title: '20+ Yrs Experience',
    desc: 'Established in 2002',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-sand-warm py-8 border-y border-sand-border/70 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center text-center">
          {trustItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index} 
                className="flex flex-col items-center justify-center p-3 hover:scale-105 transition-all duration-300 group"
              >
                <div className="bg-forest-deep/5 p-3 rounded-full text-forest-deep group-hover:bg-forest-deep group-hover:text-white transition-colors duration-300 mb-3 shadow-sm border border-sand-border">
                  <IconComponent className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-xs tracking-wide text-forest-charcoal uppercase mb-0.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[10px] text-muted-text font-medium leading-normal">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
