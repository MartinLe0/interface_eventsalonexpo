
import React from 'react';
import { ArrowLeft, Home, User, Menu as MenuIcon } from 'lucide-react';
import { ScreenType, EventConfig } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: ScreenType;
  isPMR: boolean;
  onNavigate: (screen: ScreenType) => void;
  onTogglePMR: () => void;
  config: EventConfig;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentScreen,
  isPMR,
  onNavigate,
  onTogglePMR,
  config
}) => {
  const isHome = currentScreen === ScreenType.HOME;
  const isAdmin = currentScreen === ScreenType.ADMIN;

  // Background Ambience
  const containerClass = isPMR 
    ? "bg-white text-black font-bold" 
    : "bg-luxury-black text-slate-100";

  // Navigation Logic: 2-in-1 Button
  const handleNavigation = () => {
    if (currentScreen === ScreenType.MENU) {
      onNavigate(ScreenType.HOME);
    } else {
      onNavigate(ScreenType.MENU);
    }
  };

  const navLabel = currentScreen === ScreenType.MENU ? 'Accueil' : 'Retour';
  const NavIcon = currentScreen === ScreenType.MENU ? Home : ArrowLeft;

  return (
    <div className={`w-full h-full flex flex-col relative overflow-hidden ${containerClass}`}>
      
      {/* --- LUXURY BACKGROUND LAYERS (Non-Home, Non-PMR) --- */}
      {!isPMR && !isHome && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
           {/* 1. Improved Subtle Pattern (Gold Dust) */}
           <div 
             className="absolute inset-0 opacity-20" 
             style={{ 
               backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)', 
               backgroundSize: '40px 40px',
               backgroundPosition: '0 0'
             }} 
           />
           {/* Second offset layer for depth */}
           <div 
             className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)', 
               backgroundSize: '60px 60px',
               backgroundPosition: '30px 30px'
             }} 
           />

           {/* 2. Golden Vignette glow at corners - Subtler */}
           <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
           <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
           
           {/* REMOVED THE FRAME HERE AS REQUESTED */}
        </div>
      )}

      {/* Top Header - Bigger for Portrait */}
      {!isHome && !isAdmin && (
        <header className={`relative z-20 px-16 py-12 flex items-center justify-between animate-fade-in
          ${isPMR ? 'bg-white border-b-4 border-black' : ''}`}>
          
          <div className="flex items-center gap-8">
             {/* Logo Container - Larger */}
             {config.logoUrl && (
               <div className="p-4 bg-transparent">
                 <img src={config.logoUrl} alt="Logo" className={`h-20 w-auto object-contain ${!isPMR && 'brightness-0 invert opacity-100 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]'}`} />
               </div>
             )}
             
             {/* Fancy Separator */}
             {!isPMR && (
               <div className="flex flex-col gap-2 opacity-50">
                 <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
               </div>
             )}

             <div className="flex flex-col">
                <span className={`uppercase tracking-[0.3em] text-lg font-light ${isPMR ? 'text-black font-black' : 'text-white'}`}>
                    {config.eventName}
                </span>
                {!isPMR && (
                   <span className="text-xs text-[#d4af37] tracking-[0.2em] uppercase mt-2 font-semibold">Édition Exclusive</span>
                )}
             </div>
          </div>
          
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative touch-pan-y scroll-smooth z-10 premium-scroll px-8 md:px-0">
        {children}
      </main>

      {/* Bottom Navigation - Oversized for Touch */}
      {!isHome && !isAdmin && (
        <div className={`relative z-30 p-16 flex justify-between items-end animate-slide-up ${isPMR ? 'bg-white border-t-4 border-black' : ''}`}>
          
          {/* Unified Back/Home Button - BIGGER */}
          <button 
            onClick={handleNavigation}
            className={`group flex items-center gap-8 transition-all duration-300 shadow-2xl relative overflow-hidden rounded-xl
                ${isPMR 
                    ? 'bg-black text-white px-12 py-8 border-4 border-black hover:bg-white hover:text-black' 
                    : 'bg-black/80 backdrop-blur-xl border border-[#d4af37]/30 px-14 py-10 hover:border-[#d4af37] hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]'}`}
          >
             {/* Gold Fill Animation */}
             {!isPMR && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#bf953f] to-[#b38728] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
             )}

             <div className={`w-10 h-10 flex items-center justify-center rounded-full
                ${isPMR ? '' : 'text-[#d4af37]'}`}>
                <NavIcon size={40} strokeWidth={isPMR ? 3 : 2} />
             </div>
             <span className={`uppercase tracking-[0.25em] text-xl font-bold ${!isPMR && 'text-gold-shine'}`}>
                {navLabel}
             </span>
          </button>
          
          {/* PMR Toggle - Bigger */}
          {isPMR && (
             <button 
                onClick={onTogglePMR}
                className="px-10 py-8 bg-black text-white font-bold uppercase tracking-wide border-2 border-black text-lg rounded-xl"
             >
                <div className="flex items-center gap-4">
                   <User size={32} />
                   <span>Mode Standard</span>
                </div>
             </button>
          )}
        </div>
      )}
    </div>
  );
};
