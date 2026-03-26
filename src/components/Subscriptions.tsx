import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, Calendar, Truck, Box, Gift } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../constants';
import { Page } from '../types';

interface SubscriptionsProps {
  onPageChange: (page: Page) => void;
}

export const Subscriptions: React.FC<SubscriptionsProps> = ({ onPageChange }) => {
  return (
    <div className="pt-32 pb-24 px-8 md:px-12 max-w-7xl mx-auto">
      <header className="text-center mb-24 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block bg-secondary/10 text-secondary px-4 py-1 rounded-full font-label text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          The Ferndale Collective
        </motion.div>
        <h1 className="font-headline text-5xl md:text-7xl text-primary font-bold mb-8">The Curated Crate</h1>
        <p className="font-body text-on-surface-variant text-lg leading-relaxed">
          Exclusive access to limited batches, seasonal varieties, and the very best of our aging room, delivered with care from our farm to your table.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            name: 'The Taster',
            price: '28',
            description: 'A perfect monthly introduction to our heritage range.',
            features: ['2 x 250g Seasonal Cheeses', 'Handwritten Tasting Notes', '10% Catalog Discount', 'Plastic-free Packaging'],
            popular: false,
            icon: <Box size={24} />
          },
          {
            name: 'The Connoisseur',
            price: '48',
            description: 'Our most sought-after selection for the true enthusiast.',
            features: ['4 x 250g Curated Cheeses', '1 x Seasonal Pairing (Chutney/Honey)', 'Early Access to Limited Batches', 'Priority Local Delivery'],
            popular: true,
            icon: <Star size={24} />
          },
          {
            name: 'The Larder',
            price: '82',
            description: 'The ultimate Norfolk dairy experience for the whole family.',
            features: ['6 x 250g Full Heritage Range', '2 x Artisanal Field Pairings', 'Annual Invitation to Farm Day', 'Personal Account Manager'],
            popular: false,
            icon: <Gift size={24} />
          }
        ].map((plan, idx) => (
          <motion.article 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -12 }}
            className={`relative p-12 rounded-sm border flex flex-col transition-all duration-500 ${
              plan.popular 
                ? 'bg-primary text-on-primary border-primary shadow-3xl ring-4 ring-secondary/20' 
                : 'bg-white border-outline-variant/10 shadow-lg'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-primary px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl">
                Most Popular
              </div>
            )}
            
            <div className={`mb-8 p-4 rounded-full w-fit ${plan.popular ? 'bg-secondary/20 text-secondary' : 'bg-primary/5 text-primary'}`}>
              {plan.icon}
            </div>

            <h3 className={`font-headline text-3xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-primary'}`}>{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-8 border-b border-outline-variant/10 pb-6">
              <span className="text-5xl font-headline font-bold">£{plan.price}</span>
              <span className={`text-[10px] font-label uppercase tracking-widest font-bold ${plan.popular ? 'text-on-primary/60' : 'text-outline/60'}`}>/ monthly crate</span>
            </div>
            
            <p className={`text-sm mb-10 font-body leading-relaxed flex-grow ${plan.popular ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
              {plan.description}
            </p>
            
            <ul className="space-y-6 mb-12">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-4 text-[11px] font-label font-bold uppercase tracking-tight">
                  <Check size={16} className={plan.popular ? 'text-secondary' : 'text-primary'} />
                  <span className={plan.popular ? 'text-on-primary' : 'text-primary/80'}>{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className={`w-full py-5 font-label text-[10px] uppercase tracking-[0.3em] font-bold transition-all shadow-xl rounded-sm ${
              plan.popular 
                ? 'bg-secondary text-primary hover:bg-white' 
                : 'bg-primary text-on-primary hover:bg-primary/90'
            }`}>
              Join the Collective
            </button>
          </motion.article>
        ))}
      </div>

      <section className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-outline-variant/10 pt-24">
        {[
          { icon: <Calendar size={32} />, title: "Flexible Heritage", desc: "Pause or adjust your deliveries with the seasons. We harvest when the milk is best." },
          { icon: <Star size={32} />, title: "Small Batch Only", desc: "Receive varieties that never leave the farm. Experimental finishes from our head cheesemaker." },
          { icon: <Truck size={32} />, title: "Farm to Door", desc: "Carbon-neutral delivery across the UK, though we prefer the winding roads of Norfolk." }
        ].map((feature, i) => (
          <div key={i} className="text-center group">
            <div className="w-20 h-20 bg-surface-container-high rounded-sm flex items-center justify-center mx-auto text-primary group-hover:bg-secondary/10 group-hover:text-secondary transition-all duration-500 mb-8">
              {feature.icon}
            </div>
            <h4 className="font-headline text-2xl text-primary font-bold mb-4">{feature.title}</h4>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
