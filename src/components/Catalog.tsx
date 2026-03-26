import React from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { ShoppingBasket, Star, Info, ChevronRight } from 'lucide-react';
import { Page } from '../types';

interface CatalogProps {
  onPageChange: (page: Page) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ onPageChange }) => {
  return (
    <div className="pt-32 pb-24 px-8 md:px-12 max-w-7xl mx-auto">
      <header className="mb-20 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block bg-secondary/10 text-secondary px-4 py-1 rounded-full font-label text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          Artisanal Norfolk Selection
        </motion.div>
        <h1 className="font-headline text-5xl md:text-7xl text-primary font-bold mb-8 leading-tight">
          The Ferndale Larder
        </h1>
        <p className="font-body text-on-surface-variant text-lg leading-relaxed">
          Each wheel of Ferndale cheese is hand-pressed and cloth-bound using raw milk from our own herd. Explore the depth and character of Norfolk's finest.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {PRODUCTS.map((product, idx) => (
          <motion.article 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-8">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="bg-surface/90 backdrop-blur-sm text-primary px-3 py-1 text-[9px] font-label font-bold uppercase tracking-widest shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute bottom-8 right-8 bg-primary text-on-primary p-4 rounded-full shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <ShoppingBasket size={24} />
              </motion.button>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">{product.category}</p>
                  <h2 className="text-3xl font-headline font-bold text-primary">{product.name}</h2>
                </div>
                <p className="text-2xl font-headline text-primary">£{product.price.toFixed(2)}</p>
              </div>
              <p className="font-body text-on-surface-variant leading-relaxed line-clamp-2">
                {product.description}
              </p>
              
              <div className="pt-6 border-t border-outline-variant/10 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-secondary">
                    <Star size={14} fill="currentColor" />
                    <span className="text-[10px] font-label font-bold uppercase tracking-widest">Tasting Notes</span>
                  </div>
                  <p className="text-[11px] font-body text-outline italic">"{product.tastingNotes}"</p>
                </div>
                <button className="flex items-center gap-2 text-primary font-label text-[10px] font-bold uppercase tracking-widest group/btn">
                  View Details
                  <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Seasonal Highlight Card */}
      <section className="mt-40 bg-primary-container p-12 md:p-24 rounded-sm relative overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-5"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-10">
            <span className="bg-secondary/20 text-secondary px-4 py-1 rounded-full font-label text-[10px] font-bold uppercase tracking-widest">Limited Release</span>
            <h2 className="text-5xl md:text-6xl font-headline font-bold text-on-primary leading-tight">Harvest Gold:<br/>Spring Selection</h2>
            <p className="text-on-primary/70 font-body text-xl leading-relaxed">
              Made only during the three weeks of May when the cows first taste the spring clover. A vibrant, floral finish that evaporates on the palate.
            </p>
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-headline text-secondary">£22.00</span>
              <span className="text-on-primary/40 text-sm font-label uppercase">/ per 250g wedge</span>
            </div>
            <button 
              onClick={() => onPageChange('subscriptions')}
              className="bg-primary text-on-primary px-8 py-3 rounded-sm font-label font-bold uppercase tracking-widest text-[10px] hover:bg-secondary hover:text-primary transition-all"
            >
              Subscribe
            </button>
          </div>
          <motion.div 
            whileHover={{ scale: 1.02, rotate: -1 }}
            className="aspect-square bg-surface rounded-sm shadow-3xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1485962391905-fb30bad77341?q=80&w=1200&auto=format&fit=crop" 
              alt="Harvest Gold" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};
