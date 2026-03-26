import React from 'react';
import { Mail, Globe, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-highest py-16 px-8 border-t border-outline-variant/15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-headline italic text-primary mb-6">Ferndale Farm Norfolk</div>
          <p className="font-body text-sm text-on-surface-variant max-w-sm">
            Preserving the traditional methods of Norfolk cheese making since 1924. Sustainable, ethical, and unapologetically flavorful.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <Globe size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <Mail size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>
        
        <div className="space-y-4">
          <p className="font-label text-xs font-bold uppercase tracking-widest text-primary">Quick Links</p>
          <ul className="space-y-2 font-body text-sm text-on-surface-variant">
            <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">The Aging Room</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Wholesale</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Stockist Sync</a></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <p className="font-label text-xs font-bold uppercase tracking-widest text-primary">Visit Us</p>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            Little Barningham,<br />
            Norwich NR11 7AG,<br />
            United Kingdom
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-label text-[10px] uppercase tracking-widest text-outline">© 2024 Ferndale Farm Norfolk. All Rights Reserved.</p>
        <p className="font-label text-[10px] uppercase tracking-widest text-outline">Made with Intent in the UK.</p>
      </div>
    </footer>
  );
};
