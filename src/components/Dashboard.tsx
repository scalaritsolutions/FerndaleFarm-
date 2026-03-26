import React from 'react';
import { motion } from 'motion/react';
import { BATCHES, WHOLESALE_METRICS, INSIGHTS } from '../constants';
import { Thermometer, Droplets, Clock, MapPin, ChevronRight, Activity, BarChart3 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Page } from '../types';

interface DashboardProps {
  onPageChange: (page: Page) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onPageChange }) => {
  return (
    <div className="pt-32 pb-24 px-8 md:px-12 max-w-7xl mx-auto">
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">Live Dairy Operations</span>
          </motion.div>
          <h1 className="font-headline text-5xl md:text-6xl text-primary font-bold">Dairy Manager</h1>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="bg-surface-container-high px-8 py-4 rounded-sm border border-outline-variant/20 shadow-sm">
            <p className="font-label text-[9px] uppercase tracking-widest text-outline mb-1">Active Maturation</p>
            <p className="font-headline text-3xl text-primary">142 Wheels</p>
          </div>
          <button className="bg-primary text-on-primary px-8 py-4 rounded-sm shadow-xl flex items-center gap-3 cursor-pointer hover:bg-primary-container transition-all group">
            <Activity size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            <span className="font-label text-[10px] font-bold uppercase tracking-widest">Log New Batch</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Active Batches List */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
            <h2 className="font-label text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-3">
              <Clock size={16} className="text-secondary" /> Maturation Pipeline
            </h2>
            <button className="text-[10px] font-label font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors">View All Batches</button>
          </div>
          
          <div className="space-y-4">
            {BATCHES.map((batch, idx) => (
              <motion.div 
                key={batch.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white border border-outline-variant/10 p-8 rounded-sm flex flex-col md:flex-row gap-10 hover:shadow-2xl hover:shadow-primary/5 transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-full md:w-40 h-40 bg-surface-container rounded-sm overflow-hidden shrink-0 shadow-inner">
                  <img src={batch.image} alt={batch.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
                
                <div className="flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-label text-[9px] font-bold text-secondary uppercase tracking-widest">Batch #{batch.id}</span>
                        <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                        <span className="text-[10px] font-medium text-outline flex items-center gap-1">
                          <MapPin size={10} /> {batch.location}
                        </span>
                      </div>
                      <h3 className="font-headline text-3xl text-primary">{batch.name}</h3>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20">
                      {batch.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="space-y-1">
                      <p className="text-[9px] font-label uppercase tracking-widest text-outline">Temp</p>
                      <div className="flex items-center gap-2">
                        <Thermometer size={14} className="text-secondary" />
                        <span className="text-lg font-headline text-primary">{batch.temp}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-label uppercase tracking-widest text-outline">Humidity</p>
                      <div className="flex items-center gap-2">
                        <Droplets size={14} className="text-secondary" />
                        <span className="text-lg font-headline text-primary">{batch.humidity}</span>
                      </div>
                    </div>
                    <div className="col-span-2 space-y-3">
                      <div className="flex justify-between text-[9px] font-label uppercase tracking-widest text-primary font-bold">
                        <span>Maturation Progress</span>
                        <span>{batch.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${batch.progress}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-primary"
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center pt-4 md:pt-0">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-outline group-hover:text-primary group-hover:bg-secondary/20 transition-all">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Intelligence Side Panel */}
        <aside className="lg:col-span-4 space-y-10">
          <div className="bg-primary p-10 rounded-sm shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 paper-texture opacity-10"></div>
            <div className="relative z-10">
              <h2 className="font-headline text-2xl text-on-primary mb-8">Wholesale Insights</h2>
              <div className="space-y-8">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-sm bg-secondary/20 flex items-center justify-center text-secondary">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-primary/60">Weekly Growth</p>
                    <p className="font-headline text-2xl text-on-primary">+12.4%</p>
                  </div>
                </div>
                <div className="p-6 bg-on-primary/5 rounded-sm border border-on-primary/10">
                  <p className="text-[11px] font-body text-on-primary/80 leading-relaxed italic">
                    "High demand detected for Norfolk Tawny from London-based delis. Recommend increasing Ale Washing frequency for Batch #405."
                  </p>
                  <p className="text-[9px] font-label uppercase tracking-widest text-secondary mt-4 font-bold">— Farm Intelligence</p>
                </div>
              </div>
              <button className="w-full mt-10 py-5 bg-secondary text-primary font-label text-[10px] font-bold uppercase tracking-widest hover:bg-secondary-container transition-all">
                Export Wholesale Report
              </button>
            </div>
          </div>

          <div className="bg-surface-container-high p-10 rounded-sm border border-outline-variant/10">
            <h3 className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-8 border-b border-outline-variant/20 pb-4">Internal Schedule</h3>
            <ul className="space-y-6">
              {[
                { task: 'Reverse Batch #398', time: 'Today, 2:00 PM', priority: 'High' },
                { task: 'Brine Wash Cycle #403', time: 'Tomorrow, 9:00 AM', priority: 'Med' },
                { task: 'PH Test Batch #410', time: 'Friday, 11:00 AM', priority: 'High' }
              ].map((t, i) => (
                <li key={i} className="flex gap-5 group cursor-pointer">
                  <div className={cn(
                    "w-1 h-12 rounded-full transition-all group-hover:scale-y-110",
                    t.priority === 'High' ? "bg-secondary" : "bg-outline-variant"
                  )}></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-primary group-hover:text-secondary transition-colors">{t.task}</p>
                    <p className="text-[10px] text-outline uppercase tracking-widest mt-1 font-label">{t.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
