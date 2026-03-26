import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, Droplets, MapPin } from 'lucide-react';
import { HERO_CONTENT, FARM_STORY } from '../constants';
import { Page } from '../types';

interface HomeProps {
  onPageChange: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_CONTENT.image} 
            alt="Norfolk Dapple Cheese" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-surface"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center px-4 max-w-5xl"
        >
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="font-label text-xs uppercase text-on-primary mb-8"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>
          <h1 className="text-6xl md:text-8xl text-on-primary mb-10 leading-[1.1] font-headline font-bold drop-shadow-sm">
            {HERO_CONTENT.title}
          </h1>
          <p className="text-on-primary/90 font-body text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            {HERO_CONTENT.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => onPageChange('catalog')}
              className="w-full sm:w-auto bg-secondary text-primary px-10 py-5 rounded-sm font-label font-bold uppercase tracking-widest text-[11px] hover:bg-secondary-container transition-all shadow-lg hover:shadow-secondary/20"
            >
              Explore the Collection
            </button>
            <button className="w-full sm:w-auto bg-surface/10 backdrop-blur-md text-on-primary border border-on-primary/20 px-10 py-5 rounded-sm font-label font-bold uppercase tracking-widest text-[11px] hover:bg-surface/20 transition-all">
              Our Heritage Story
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-on-primary/50 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-widest font-label font-bold">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-on-primary/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-surface py-32 px-8 md:px-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-dim opacity-50 -z-10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-top-2 border-secondary/30"></div>
            <img 
              src={FARM_STORY.image} 
              alt="Ferndale Farm Landscape" 
              className="w-full h-[650px] object-cover rounded-sm shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-10 -right-10 bg-primary p-8 text-on-primary z-20 max-w-xs shadow-xl hidden lg:block">
              <p className="font-headline text-2xl italic leading-tight">"The soul of the cheese begins in the soil."</p>
              <p className="font-label text-[10px] uppercase tracking-widest mt-4 opacity-70">— Arthur Ferndale</p>
            </div>
          </motion.div>
          
          <div className="space-y-10">
            <div className="space-y-4">
              <p className="font-label text-[11px] uppercase tracking-[0.3em] text-secondary font-bold">The Heritage</p>
              <h2 className="text-5xl md:text-6xl text-primary leading-tight font-headline font-bold">{FARM_STORY.title}</h2>
            </div>
            <p className="text-on-surface-variant font-body leading-loose text-xl">
              {FARM_STORY.description}
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="flex items-start gap-4">
                <div className="bg-surface-container p-3 rounded-full text-secondary">
                  <Leaf size={24} />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary">Closed Herd</h4>
                  <p className="text-sm text-outline mt-1 font-body">Pedigree Friesians graze our historic pastures.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-surface-container p-3 rounded-full text-secondary">
                  <Droplets size={24} />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary">Raw Milk</h4>
                  <p className="text-sm text-outline mt-1 font-body">Unpasteurised for superior, natural depth of flavor.</p>
                </div>
              </div>
            </div>
            <motion.button 
              whileHover={{ x: 10 }}
              className="group flex items-center gap-4 text-primary font-label text-xs font-bold uppercase tracking-widest pt-8"
            >
              Learn More About Our Process
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Soil to Slice Map Section */}
      <section className="bg-primary py-32 text-on-primary relative overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-5"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10 text-center mb-24">
          <p className="font-label text-[11px] uppercase tracking-[0.4em] text-secondary mb-6 font-bold">Soil to Slice</p>
          <h2 className="text-5xl md:text-6xl font-headline font-bold mb-8">A Journey of Provenance</h2>
          <p className="text-on-primary/70 max-w-2xl mx-auto font-body text-lg leading-relaxed">
            Every slice of Ferndale cheese tells a story of North Norfolk, from the flinty fields of Abbey Farm to your kitchen table.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-0 border border-on-primary/10 rounded-sm overflow-hidden">
          {[
            { step: "01", title: "The Pasture", desc: "Heritage grasses growing in the coastal salt air of Binham.", icon: <Leaf size={32} /> },
            { step: "02", title: "The Dairy", desc: "Hand-pressed and cloth-bound using traditional methods.", icon: <Droplets size={32} /> },
            { step: "03", title: "The Cellar", desc: "Aged for up to 18 months in our controlled aging rooms.", icon: <MapPin size={32} /> }
          ].map((item, idx) => (
            <div key={idx} className="p-16 border-r border-on-primary/10 last:border-0 hover:bg-on-primary/5 transition-colors group">
              <div className="text-secondary mb-8 group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
              <span className="font-label text-[10px] text-secondary font-bold uppercase tracking-widest mb-4 block">{item.step}</span>
              <h3 className="text-3xl font-headline mb-4">{item.title}</h3>
              <p className="text-on-primary/60 font-body leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 bg-surface-container-high text-center relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-3xl mx-auto px-8 relative z-10">
          <h2 className="text-5xl md:text-7xl text-primary font-headline font-bold mb-10 leading-tight">Taste the Legend.</h2>
          <p className="font-body text-on-surface-variant text-xl mb-12 leading-relaxed">
            Curated monthly crates delivered from our aging room to your doorstep. Experience the full evolution of the Norfolk Dapple.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => onPageChange('subscriptions')}
              className="w-full sm:w-auto bg-primary text-on-primary px-14 py-6 rounded-sm font-label font-bold uppercase tracking-[0.2em] text-[11px] hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              Start Your Subscription
            </button>
            <button 
              onClick={() => onPageChange('catalog')}
              className="w-full sm:w-auto text-primary border-b-2 border-primary/20 hover:border-primary pb-2 font-label font-bold uppercase tracking-[0.2em] text-[11px] transition-all"
            >
              Discover All Cheeses
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
