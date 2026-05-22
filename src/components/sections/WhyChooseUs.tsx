'use client';

import React from 'react';
import { Clock, Shield, Award, Sparkles, MessageSquareHeart, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Clock,
    title: 'Fast Response Times',
    desc: 'We prioritize prompt HVAC dispatch to restore your home safety and comfort as quickly as possible.',
  },
  {
    icon: Shield,
    title: 'Transparent Pricing',
    desc: 'No hidden diagnostic charges or service fees. You get upfront, honest quotes before we begin work.',
  },
  {
    icon: Award,
    title: 'Experienced Crew',
    desc: 'Experienced professionals established in 2002, serving central Ohio with small-town customer care.',
  },
  {
    icon: Sparkles,
    title: 'Emergency Availability',
    desc: 'On-call heating and AC specialists ready to assist with emergency HVAC failure.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Trusted Local Reputation',
    desc: 'An A+ BBB rating and hundreds of repeat customers who rely on us season after season.',
  },
  {
    icon: CheckCircle2,
    title: 'Warranty Protection',
    desc: 'Backed by parts warranties and a 1-year labor warranty on our cooling and heating installations.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-warm-gradient border-t border-sand-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
            Why Choose Alum Creek?
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-forest-charcoal leading-tight">
            The Local Difference in Heating & Cooling
          </h3>
          <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex items-start gap-4"
              >
                <div className="bg-forest-deep/5 text-forest-deep p-3 rounded-xl shrink-0 border border-sand-border/10">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-forest-charcoal mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-muted-text leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
