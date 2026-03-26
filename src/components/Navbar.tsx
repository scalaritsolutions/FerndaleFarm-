import React from 'react';
import { ShoppingBasket, User, Menu, X, Bird, ChevronRight } from 'lucide-react';
import { Page } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Our Story', value: 'home' },
    { label: 'The Larder', value: 'catalog' },
    { label: 'Subscriptions', value: 'subscriptions' },
    { label: 'Stockists', value: 'locators' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/5 px-8 md:px-16 py-6 flex justify-between items-center transition-all duration-300">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => onPageChange('home')}
      >
        <div className="bg-primary p-2 rounded-full group-hover:rotate-12 transition-transform duration-500 w-10 h-10 flex items-center justify-center overflow-hidden">
          <img src="/favicon.png" alt="Ferndale Farm Logo" className="w-full h-full object-cover scale-125" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-headline font-bold text-primary tracking-tight leading-none">Ferndale Farm</span>
          <span className="text-[8px] font-label font-bold uppercase tracking-[0.3em] text-secondary mt-1">Norfolk Artisan Cheese</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center space-x-12">
        {navItems.map((item) => (
          <button
            key={item.value}
            onClick={() => onPageChange(item.value)}
            className={cn(
              "font-label uppercase tracking-[0.2em] text-[10px] font-bold transition-all duration-300 relative py-2",
              currentPage === item.value 
                ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary" 
                : "text-outline hover:text-primary"
            )}
          >
            {item.label}
          </button>
        ))}
        <div className="w-[1px] h-6 bg-outline-variant/20 mx-4"></div>
        <button 
          onClick={() => onPageChange('dashboard')}
          className={cn(
            "font-label uppercase tracking-[0.2em] text-[10px] font-bold transition-all px-4 py-2 border border-primary/10 rounded-sm",
            currentPage === 'dashboard' ? "bg-primary text-on-primary" : "text-primary hover:bg-primary-container hover:text-on-primary"
          )}
        >
          Dairy Manager
        </button>
      </div>

      <div className="flex items-center space-x-8">
        <div className="hidden sm:flex items-center space-x-6">
          <button className="text-primary hover:text-secondary transition-colors relative">
            <ShoppingBasket size={22} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-secondary text-primary text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">2</span>
          </button>
          <button className="text-primary hover:text-secondary transition-colors">
            <User size={22} strokeWidth={1.5} />
          </button>
        </div>
        <button 
          className="lg:hidden text-primary p-2 hover:bg-surface-container rounded-sm transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface border-b border-outline-variant/15 p-12 flex flex-col space-y-8 lg:hidden shadow-2xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onPageChange(item.value);
                setIsMenuOpen(false);
              }}
              className="font-label uppercase tracking-[0.3em] text-xs font-bold text-left text-primary flex justify-between items-center group"
            >
              {item.label}
              <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
          <button 
            onClick={() => {
              onPageChange('dashboard');
              setIsMenuOpen(false);
            }}
            className="font-label uppercase tracking-[0.3em] text-xs font-bold text-left text-secondary flex justify-between items-center"
          >
            Dairy Manager
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </nav>
  );
};
