import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Plus, Minus, Navigation, Store } from 'lucide-react';
import { Page } from '../types';

interface LocatorsProps {
  onPageChange: (page: Page) => void;
}

export const Locators: React.FC<LocatorsProps> = ({ onPageChange }) => {
  return (
    <main className="pt-24 min-h-screen flex flex-col md:flex-row overflow-hidden h-screen bg-surface">
      {/* Sidebar: Stockist List */}
      <aside className="w-full md:w-[480px] bg-white border-r border-outline-variant/10 flex flex-col h-full overflow-hidden shrink-0 shadow-2xl z-10">
        <div className="p-10 border-b border-outline-variant/5 mb-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">Find a Ferndale Stockist</span>
          </motion.div>
          <h1 className="font-headline text-5xl text-primary font-bold mb-8 leading-tight">Norfolk Partners</h1>
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-outline/40 pointer-events-none group-focus-within:text-primary transition-colors" size={20} />
            <input 
              className="w-full bg-surface-container/5 border border-outline-variant/20 rounded-sm focus:border-primary focus:ring-4 focus:ring-primary/5 py-4 pl-14 pr-4 font-label text-sm transition-all placeholder:text-outline/30" 
              placeholder="Postcode or Norfolk village..." 
              type="text"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-6 pb-24 no-scrollbar space-y-2">
          {[
            { name: 'The Norfolk Deli', dist: '0.8 miles', addr: '16 Greevegate, Hunstanton PE36 6AA', type: 'Deli', status: 'Fresh Delivery Today' },
            { name: "Godfrey's Kitchen", dist: '2.4 miles', addr: 'High St, Little Walsingham NR22 6AA', type: 'Farm Shop', status: 'In Stock' },
            { name: 'The Old Dairy Shop', dist: '4.1 miles', addr: 'Manor Farm, Binham NR21 0DQ', type: 'Boutique', status: 'Limited Harvest Gold' },
            { name: 'Back to the Garden', dist: '5.7 miles', addr: 'Letheringsett, Holt NR25 7JJ', type: 'Restaurant Partner', status: 'Seasonal Selection' },
            { name: 'Jarretts of Wymondham', dist: '14.2 miles', addr: 'Market St, Wymondham NR18 0AJ', type: 'Deli', status: 'In Stock' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ x: 8 }}
              className={`p-6 transition-all cursor-pointer rounded-sm border-l-4 ${idx === 0 ? 'bg-primary-container/5 border-secondary' : 'bg-transparent border-transparent hover:bg-surface-container/10'}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-[9px] font-label font-bold uppercase tracking-widest text-secondary mb-1">{item.type}</p>
                  <h3 className="font-headline font-bold text-primary text-2xl">{item.name}</h3>
                </div>
                <span className="font-label text-[10px] font-bold text-outline-variant">{item.dist}</span>
              </div>
              <p className="text-on-surface-variant text-[11px] font-body mb-4 leading-relaxed opacity-70">{item.addr}</p>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] font-label font-bold uppercase tracking-widest text-primary/60">
                  {item.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </aside>

      {/* Map Feature (Mocked with stylized imagery) */}
      <section className="flex-1 relative bg-surface-dim overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale contrast-[0.8] brightness-[0.8] sepia-[0.2]" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524810086706-f810492dec12?q=80&w=2000&auto=format&fit=crop')" }}
        ></div>
        
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
        
        {/* Custom Decorative Pin Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[35%] left-[42%] w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        {/* Custom Pins */}
        <div className="absolute top-[38%] left-[45%] group cursor-pointer pointer-events-auto">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-16 h-16 bg-secondary/20 rounded-full animate-ping"></div>
            <div className="relative w-10 h-10 bg-primary text-secondary flex items-center justify-center rounded-full shadow-2xl border-2 border-secondary group-hover:scale-125 transition-transform duration-500">
              <MapPin size={18} strokeWidth={2.5} />
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              whileHover={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute bottom-full mb-4 bg-white p-4 rounded-sm shadow-3xl pointer-events-none min-w-[200px]"
            >
              <p className="text-[9px] font-label uppercase tracking-widest text-secondary font-bold mb-1">Our Featured Partner</p>
              <p className="font-headline text-lg text-primary font-bold">The Norfolk Deli</p>
              <p className="text-[10px] text-outline mt-1 font-body">16 Greevegate, Hunstanton</p>
            </motion.div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-10 right-10 flex flex-col gap-3">
          <button className="w-14 h-14 bg-white text-primary shadow-2xl flex items-center justify-center rounded-sm hover:bg-secondary hover:text-primary transition-all group">
            <Plus size={24} className="group-hover:rotate-90 transition-transform" />
          </button>
          <button className="w-14 h-14 bg-white text-primary shadow-2xl flex items-center justify-center rounded-sm hover:bg-secondary hover:text-primary transition-all">
            <Minus size={24} />
          </button>
          <button className="w-14 h-14 bg-primary text-secondary shadow-2xl flex items-center justify-center rounded-sm hover:scale-110 transition-transform mt-4">
            <Navigation size={24} strokeWidth={2.5} />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="absolute top-10 left-10 hidden md:flex items-center gap-4">
          <button className="px-8 py-3 bg-white/95 backdrop-blur text-primary text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl border border-outline-variant/10 rounded-sm hover:bg-primary hover:text-white transition-all">
            Filter by Stockist Type
          </button>
          <div className="flex gap-2">
            <span className="px-5 py-3 bg-secondary text-primary text-[9px] font-bold uppercase tracking-widest rounded-sm shadow-xl">Delis</span>
            <span className="px-5 py-3 bg-primary text-on-primary text-[9px] font-bold uppercase tracking-widest rounded-sm shadow-xl opacity-60">Farm Shops</span>
          </div>
        </div>
      </section>
    </main>
  );
};
