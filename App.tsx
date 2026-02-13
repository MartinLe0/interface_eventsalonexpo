
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout';
import { AdminPanel } from './components/AdminPanel';
import { INITIAL_CONFIG } from './constants';
import { AppState, ScreenType, EventConfig, FeedbackItem } from './types';
import { 
  Map, Calendar, Users, Info, 
  MapPin, Clock, ArrowRight, User, MessageSquareHeart, Star, Send, MousePointerClick, Diamond, Globe, QrCode, Lock
} from 'lucide-react';

// --- Utility Components ---

const DateTimeDisplay: React.FC<{ isPMR: boolean }> = ({ isPMR }) => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const dateString = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className={`flex flex-col items-end ${isPMR ? 'text-black' : 'text-gold-shine'}`}>
      <span className={`text-6xl md:text-7xl font-light tracking-widest ${isPMR ? 'font-black' : ''}`}>{timeString}</span>
      <div className={`h-1 w-20 my-4 ml-auto ${isPMR ? 'bg-black' : 'bg-[#d4af37]'}`} />
      <span className="text-lg font-bold uppercase tracking-[0.3em] text-white/80">{dateString}</span>
    </div>
  );
};

// --- Sub-components for Screens ---

// 1. HOME SCREEN
const HomeScreen: React.FC<{ 
  config: EventConfig; 
  onStart: () => void; 
  onTogglePMR: () => void; 
  onAdmin: () => void;
  isPMR: boolean;
}> = ({ config, onStart, onTogglePMR, onAdmin, isPMR }) => (
  // CLICK ANYWHERE TO START
  <div 
    className="h-full flex flex-col p-16 relative z-0 overflow-hidden cursor-pointer" 
    onClick={onStart}
  >
    
    {/* Background */}
    <div className="absolute inset-0 z-[-1] bg-luxury-black">
      {!isPMR && config.homeBackgroundImageUrl && (
        <>
          <img 
            src={config.homeBackgroundImageUrl} 
            alt="Background" 
            className="w-full h-full object-cover opacity-30 grayscale contrast-125" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/90 to-luxury-black/40" />
        </>
      )}
      {isPMR && <div className="absolute inset-0 bg-white" />}
    </div>

    {/* Header */}
    <div className="w-full flex justify-between items-start animate-fade-in relative z-10">
       {!isPMR && (
          <img src={config.logoUrl} className="h-24 w-auto object-contain brightness-0 invert opacity-90 drop-shadow-lg" alt="Logo" />
       )}
       {isPMR && <div />} 
       <DateTimeDisplay isPMR={isPMR} />
    </div>
    
    {/* Center - MASSIVE TYPOGRAPHY */}
    <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[90%] mx-auto text-center space-y-24 animate-slide-up relative z-10">
      
      <div className="space-y-10">
        <h2 className={`uppercase tracking-[0.4em] text-2xl md:text-3xl font-bold ${isPMR ? 'text-black' : 'text-gold-shine'}`}>
           {config.eventDate} • {config.eventLocation}
        </h2>
        
        <h1 className={`leading-none ${isPMR ? 'text-9xl text-black font-black' : 'text-8xl md:text-[10rem] text-white font-normal tracking-tight drop-shadow-2xl'}`}>
          {isPMR ? config.eventName.toUpperCase() : (
            <>
               <span className="block font-medium">{config.eventName.split(' ')[0]}</span>
               <span className="font-light text-white/70">{config.eventName.split(' ').slice(1).join(' ')}</span>
            </>
          )}
        </h1>
      </div>

      <div className={`h-px w-64 ${isPMR ? 'bg-black h-2 rounded-full' : 'bg-gradient-to-r from-transparent via-[#d4af37] to-transparent'}`}></div>

      <p className={`max-w-4xl font-medium leading-relaxed tracking-wide ${isPMR ? 'text-4xl text-black font-black' : 'text-3xl md:text-4xl text-slate-100'}`}>
        {config.welcomeMessage}
      </p>

      {/* Start CTA */}
      <div className="pt-16 group">
        <div className={`relative ${isPMR ? '' : 'animate-breathe'}`}>
           {/* Glow Effect (Behind) */}
           {!isPMR && (
             <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#b38728] opacity-20 blur-2xl group-hover:opacity-60 transition-opacity duration-500"></div>
           )}

           {/* Button Body */}
           <div className={`
               relative px-28 py-10 overflow-hidden transition-all duration-300 rounded-lg
               ${isPMR 
                 ? 'bg-black text-white border-4 border-black hover:bg-white hover:text-black' 
                 : 'bg-black/40 backdrop-blur-md border border-[#d4af37] shadow-[0_0_50px_rgba(212,175,55,0.2)]'}
           `}>
               {/* Shine Swipe Animation */}
               {!isPMR && (
                 <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] animate-slide-shine"></div>
               )}

               <span className={`relative z-10 uppercase tracking-[0.5em] text-3xl font-black ${isPMR ? '' : 'text-gold-shine group-hover:text-white transition-colors'}`}>
                 Entrer
               </span>
           </div>
        </div>
        {!isPMR && (
          <p className="mt-8 text-sm text-white/40 uppercase tracking-[0.3em] font-light animate-pulse">Touchez l'écran pour commencer</p>
        )}
      </div>
    </div>
    
    {/* Footer PMR */}
    <div className="w-full flex justify-center pb-12 animate-fade-in relative z-10">
      <button 
        onClick={(e) => { e.stopPropagation(); onTogglePMR(); }} // Stop propagation prevents launching Start
        className={`flex items-center gap-4 px-10 py-5 rounded-full transition-all duration-300 uppercase tracking-[0.2em] text-sm font-bold
          ${isPMR 
          ? 'bg-black text-white border-2 border-black' 
          : 'bg-black/50 text-white/50 border border-white/10 hover:bg-white hover:text-black hover:border-white'}`}
      >
        <User size={20} />
        <span>{isPMR ? 'Désactiver Accessibilité' : 'Mode Accessibilité'}</span>
      </button>
    </div>

    {/* Admin Lock - Discreet Bottom Right */}
    <button
      onClick={(e) => { e.stopPropagation(); onAdmin(); }} // Stop propagation prevents launching Start
      className={`absolute bottom-8 right-8 p-6 transition-all duration-300 z-50 opacity-30 hover:opacity-100
        ${isPMR ? 'text-black' : 'text-white'}
      `}
      aria-label="Admin"
    >
      <Lock size={24} />
    </button>
  </div>
);

// 2. MENU SCREEN
const MenuScreen: React.FC<{
  config: EventConfig;
  onNavigate: (type: ScreenType) => void;
  isPMR: boolean;
}> = ({ config, onNavigate, isPMR }) => {
  const icons: Record<string, React.ElementType> = {
    Map, Calendar, Users, Info, MessageSquareHeart, Globe
  };

  return (
    <div className="h-full p-16 md:p-24 flex flex-col justify-center relative z-0">
      
      <div className="max-w-[95%] mx-auto w-full flex flex-col h-full justify-center">
         <div className="mb-16 animate-slide-up flex flex-col items-center">
            {/* Decorative Gold Line Header - Enlarged */}
            <div className="flex items-center gap-8 mb-4">
               <div className={`h-px w-40 md:w-64 ${isPMR ? 'bg-black' : 'bg-gradient-to-r from-transparent to-[#d4af37]'}`} />
               <span className={`uppercase tracking-[0.3em] text-2xl md:text-4xl font-bold text-center ${isPMR ? 'text-black' : 'text-gold-shine'}`}>Sélectionnez votre parcours</span>
               <div className={`h-px w-40 md:w-64 ${isPMR ? 'bg-black' : 'bg-gradient-to-l from-transparent to-[#d4af37]'}`} />
            </div>
            {/* Removed 'Explorer' title as requested */}
         </div>

         <div className="grid grid-cols-2 gap-10 md:gap-14">
          {config.modules.filter(m => m.isEnabled).map((module, index) => {
            const Icon = icons[module.iconName] || Info;
            const hasImage = !!module.backgroundImageUrl && !isPMR;

            return (
              <button
                key={module.id}
                onClick={() => onNavigate(module.type)}
                style={{ animationDelay: `${index * 0.1}s` }}
                className={`
                  group relative overflow-hidden transition-all duration-700 ease-out animate-slide-up rounded-3xl
                  ${isPMR 
                    ? 'bg-white border-4 border-black text-black aspect-[3/2] hover:bg-black hover:text-white' 
                    : 'bg-black/60 backdrop-blur-xl border border-[#d4af37]/30 hover:border-[#d4af37] aspect-[3/2] shadow-2xl hover:shadow-[0_0_60px_rgba(212,175,55,0.2)]'}
                `}
              >
                {/* Gold Glow on Hover - Refined */}
                {!isPMR && (
                   <div className="absolute -inset-[100%] top-0 block bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent skew-x-12 group-hover:animate-shine opacity-0 group-hover:opacity-100 transition-opacity" />
                )}

                {/* Image Overlay */}
                {hasImage && (
                  <>
                     <img 
                       src={module.backgroundImageUrl} 
                       className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-10 grayscale mix-blend-overlay" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/90 to-transparent" />
                  </>
                )}

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10">
                   {/* Icon - Reduced margin to pull up content (mb-6 -> mb-4) */}
                   <div className={`mb-4 transition-all duration-500 p-6 rounded-full border border-transparent
                      ${isPMR ? '' : 'text-[#d4af37] group-hover:scale-110 group-hover:border-[#d4af37]/30 group-hover:bg-[#d4af37]/10'}`}>
                      <Icon size={isPMR ? 96 : 84} strokeWidth={isPMR ? 1.5 : 1} />
                   </div>
                   
                   {/* Label - Reduced margin to pull up content (mb-3 -> mb-2) */}
                   <span className={`uppercase tracking-[0.2em] text-3xl md:text-4xl font-bold transition-all duration-500 mb-2
                      ${isPMR ? 'font-bold' : 'text-gold-shine group-hover:text-white'}`}>
                      {module.label}
                   </span>

                   {/* Subtitle / Description - Bigger & WHITE */}
                   {module.subtitle && (
                      <span className={`text-lg md:text-xl uppercase tracking-wider transition-all duration-500 relative font-light
                         ${isPMR ? 'text-black font-medium' : 'text-white group-hover:text-white'}`}>
                         {module.subtitle}
                         {!isPMR && <div className="h-px w-0 group-hover:w-full bg-[#d4af37] absolute -bottom-2 left-1/2 -translate-x-1/2 transition-all duration-500" />}
                      </span>
                   )}
                </div>
              </button>
            );
          })}
         </div>
      </div>
    </div>
  );
};

// 3. PROGRAM SCREEN
const ProgramScreen: React.FC<{ config: EventConfig; isPMR: boolean }> = ({ config, isPMR }) => {
  // Extract unique dates and sort them
  const days = useMemo(() => {
    const uniqueDates = Array.from(new Set(config.programItems.map(item => item.date || '2025-10-12'))).sort();
    return uniqueDates;
  }, [config.programItems]);

  const [selectedDay, setSelectedDay] = useState<string>(days[0] || '');

  // Update selected day if days change (e.g. admin update)
  useEffect(() => {
    if (days.length > 0 && !days.includes(selectedDay)) {
       setSelectedDay(days[0]);
    }
  }, [days, selectedDay]);

  const filteredItems = config.programItems.filter(item => (item.date || '2025-10-12') === selectedDay);

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="p-16 md:p-24 max-w-[95%] mx-auto pb-40 flex flex-col h-full">
      <div className="flex flex-col items-center mb-12 animate-slide-up text-center">
         <h2 className={`text-6xl md:text-8xl font-light uppercase tracking-widest ${isPMR ? 'text-black font-black' : 'text-white'}`}>Programme</h2>
         <div className={`mt-8 h-px w-40 ${isPMR ? 'bg-black h-2' : 'bg-gradient-to-r from-transparent via-[#d4af37] to-transparent'}`} />
      </div>

      {/* Day Selector Tabs */}
      {days.length > 0 && (
        <div className="flex justify-center gap-6 mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
           {days.map((day) => (
              <button
                 key={day}
                 onClick={() => setSelectedDay(day)}
                 className={`px-8 py-4 text-xl uppercase tracking-widest transition-all duration-300 rounded-full border border-transparent
                    ${selectedDay === day 
                       ? (isPMR 
                           ? 'bg-black text-white font-bold border-black scale-105' 
                           : 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)]')
                       : (isPMR 
                           ? 'bg-white text-gray-500 border-gray-300 hover:border-black hover:text-black' 
                           : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10')
                    }
                 `}
              >
                 {formatDate(day)}
              </button>
           ))}
        </div>
      )}

      {/* Main Container - Scrollable */}
      <div className={`flex-1 overflow-y-auto premium-scroll relative p-8 md:p-12 rounded-3xl animate-slide-up
          ${isPMR ? '' : 'bg-black/40 backdrop-blur-md border border-[#d4af37]/20 shadow-2xl'}`}
          style={{ animationDelay: '0.2s' }}>
          
          {!isPMR && (
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none sticky">
                  <Calendar size={200} className="text-[#d4af37]" strokeWidth={0.5} />
              </div>
          )}

          <div className="relative border-l border-[#d4af37]/30 ml-4 md:ml-8 space-y-8 min-h-min">
            {filteredItems.length === 0 && (
                <div className={`pl-12 text-2xl ${isPMR ? 'text-black' : 'text-white/40'}`}>Aucune conférence ce jour-là.</div>
            )}
            
            {filteredItems.map((item, index) => (
              <div 
                key={item.id}
                style={{ animationDelay: `${index * 0.1}s` }} 
                className={`relative pl-12 md:pl-16 animate-slide-up group`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-[-9px] top-12 w-4 h-4 rotate-45 transition-all duration-500 z-10 border-2
                   ${isPMR ? 'bg-black border-black w-6 h-6' : 'bg-luxury-black border-[#d4af37] group-hover:bg-[#d4af37]'}`}></div>

                {/* Card Container */}
                <div className={`flex flex-col xl:flex-row gap-6 p-8 transition-all duration-500 rounded-2xl
                   ${isPMR 
                      ? 'bg-white border-4 border-black hover:bg-black hover:text-white' 
                      : 'bg-white/5 border border-white/5 hover:bg-white/10 hover:border-[#d4af37]/30 hover:shadow-lg'}`}>
                   
                   {/* Time */}
                   <div className="xl:w-48 flex-shrink-0 flex items-center xl:block xl:pt-2 xl:border-r border-white/10 xl:pr-8 pb-4 xl:pb-0 border-b xl:border-b-0">
                      <span className={`text-5xl font-light tracking-wider ${isPMR ? '' : 'text-gold-shine'}`}>{item.time}</span>
                   </div>

                   {/* Content Wrapper */}
                   <div className="flex-1 flex flex-col justify-center gap-4 min-w-0">
                      
                      {/* Title */}
                      <h3 className={`text-3xl md:text-4xl font-light uppercase tracking-wide leading-tight break-words ${isPMR ? 'font-bold' : 'text-white group-hover:text-[#d4af37] transition-colors'}`}>
                          {item.title}
                      </h3>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-y-4 gap-x-8 mt-2">
                          {/* Speaker */}
                          {item.speaker && (
                             <div className={`flex items-center gap-3 text-lg uppercase tracking-[0.15em] ${isPMR ? '' : 'text-white/60'}`}>
                                <User size={24} className={isPMR ? '' : 'text-[#d4af37]'} />
                                <span className="truncate max-w-[300px]">{item.speaker}</span>
                             </div>
                          )}

                          {/* Location Badge */}
                          <div className={`flex items-center gap-3 uppercase tracking-widest text-sm font-bold px-5 py-3 border rounded-lg max-w-full
                             ${isPMR ? 'border-black' : 'border-[#d4af37]/30 text-[#d4af37] bg-[#d4af37]/5'}`}>
                             <MapPin size={20} className="flex-shrink-0" />
                             <span className="break-words leading-tight">{item.location}</span>
                          </div>
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

// 4. MAP SCREEN
const MapScreen: React.FC<{ isPMR: boolean; config: EventConfig }> = ({ isPMR, config }) => {
  const { mapImageUrl, mapKioskLocation } = config;

  return (
    <div className="h-full w-full relative overflow-hidden flex items-center justify-center p-4 md:p-8">
      {/* Container: Changed to inline-flex with auto size to wrap image tightly */}
      <div className={`relative inline-flex justify-center items-center shadow-[0_0_80px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden animate-slide-up
         ${isPMR ? 'border-4 border-black' : 'border border-[#d4af37]/30 bg-black/80'}`}
         style={{ maxWidth: '100%', maxHeight: '100%' }}
      >
          
          {mapImageUrl ? (
            <img 
              src={mapImageUrl} 
              className="w-auto h-auto max-w-full max-h-[75vh] object-contain block" 
              alt="Plan de l'événement" 
            />
          ) : (
             <div className="w-[80vw] h-[60vh] flex items-center justify-center text-white/30 text-3xl">Plan non disponible</div>
          )}
          
          {/* Kiosk Marker */}
          {mapImageUrl && mapKioskLocation && (
             <div 
               className="absolute z-20 flex flex-col items-center pointer-events-none origin-bottom"
               style={{ 
                  left: `${mapKioskLocation.x}%`, 
                  top: `${mapKioskLocation.y}%`,
                  transform: 'translate(-50%, -100%)' // Anchors the BOTTOM CENTER of this div to the x,y coordinates
               }}
             >
                {/* Text Bubble - Increased Margin */}
                <div className={`mb-6 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-widest whitespace-nowrap shadow-xl
                   ${isPMR ? 'bg-black text-white border border-white' : 'bg-white text-black'}`}>
                   Vous êtes ici
                </div>

                {/* Pin Container */}
                <div className="relative flex flex-col items-center justify-end">
                    {/* Pin Icon - Translated down slightly to compensate for SVG internal padding */}
                    <MapPin 
                       size={isPMR ? 64 : 48} 
                       strokeWidth={isPMR ? 2 : 0}
                       fill={isPMR ? 'white' : '#ef4444'} 
                       className={`relative z-10 translate-y-[15%] ${isPMR ? 'text-black' : 'text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)]'}`} 
                    />
                    
                    {/* Glow - Positioned at the bottom (the anchor point) */}
                    <div className={`absolute bottom-0 translate-y-1/2 w-6 h-1.5 rounded-full blur-sm opacity-50 ${isPMR ? 'bg-black' : 'bg-red-600'}`}></div>
                </div>
             </div>
          )}
      </div>
    </div>
  );
};

// 5. INFO SCREEN
const InfoScreen: React.FC<{ config: EventConfig; isPMR: boolean }> = ({ config, isPMR }) => (
  <div className="p-16 md:p-24 max-w-[90%] mx-auto h-full flex flex-col pb-40">
     <div className="flex flex-col items-center mb-20 animate-slide-up text-center">
       <h2 className={`text-6xl md:text-8xl font-light uppercase tracking-widest ${isPMR ? 'text-black font-black' : 'text-white'}`}>Informations</h2>
       <div className={`mt-8 h-px w-40 ${isPMR ? 'bg-black h-2' : 'bg-gradient-to-r from-transparent via-[#d4af37] to-transparent'}`} />
     </div>
     
     <div className="flex-1 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className={`relative p-16 md:p-20 h-full rounded-3xl
           ${isPMR 
              ? 'bg-white border-4 border-black text-black font-bold' 
              : 'bg-black/60 backdrop-blur-xl border border-[#d4af37]/20 shadow-2xl'}`}>
          
          <div className={`flex items-start gap-10 mb-12 pb-12 border-b ${isPMR ? 'border-black' : 'border-white/10'}`}>
             <div className={`p-6 rounded-full ${isPMR ? 'bg-black text-white' : 'bg-[#d4af37]/10'}`}>
               <Info size={64} className={isPMR ? '' : 'text-[#d4af37]'} />
             </div>
             <div>
                <h3 className={`text-3xl uppercase tracking-widest mb-4 ${isPMR ? 'font-black' : 'text-gold-shine'}`}>Détails Pratiques</h3>
                <p className={`text-xl ${isPMR ? '' : 'text-white/50'}`}>Tout ce que vous devez savoir pour votre visite.</p>
             </div>
          </div>

          <div className={`whitespace-pre-line leading-loose text-3xl font-light tracking-wide
              ${isPMR ? '' : 'text-gray-200'}`}>
            {config.infoContent}
          </div>
        </div>
     </div>
  </div>
);

// 6. FEEDBACK SCREEN
const FeedbackScreen: React.FC<{ 
  isPMR: boolean; 
  onNavigate: (type: ScreenType) => void;
  onSubmit: (rating: number, comment: string) => void;
}> = ({ isPMR, onNavigate, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    onSubmit(rating, comment);
    setSubmitted(true);
    setTimeout(() => {
       onNavigate(ScreenType.MENU);
    }, 3000);
  };

  if (submitted) {
     return (
        <div className="h-full flex flex-col items-center justify-center p-16 text-center animate-slide-up">
           <div className={`w-40 h-40 flex items-center justify-center mb-12 border-4 rounded-full
              ${isPMR ? 'border-black text-black' : 'border-[#d4af37] text-gold-shine animate-pulse-slow'}`}>
              <Diamond size={80} strokeWidth={1} />
           </div>
           <h2 className={`text-6xl font-light uppercase tracking-widest mb-8 ${isPMR ? 'text-black font-black' : 'text-white'}`}>Merci</h2>
           <p className={`text-3xl font-light ${isPMR ? 'text-black' : 'text-gray-400'}`}>Votre avis est précieux.</p>
        </div>
     );
  }

  return (
    <div className="p-16 md:p-24 max-w-4xl mx-auto h-full flex flex-col justify-center">
       <div className="text-center mb-24 animate-slide-up">
          <h2 className={`text-6xl md:text-8xl font-light uppercase tracking-widest ${isPMR ? 'text-black font-black' : 'text-white'}`}>Votre Avis</h2>
          <div className={`mt-10 h-px w-40 mx-auto ${isPMR ? 'bg-black h-2' : 'bg-gradient-to-r from-transparent via-[#d4af37] to-transparent'}`} />
       </div>
       
       <div className={`p-16 animate-slide-up rounded-3xl ${isPMR ? 'bg-white border-4 border-black' : 'bg-black/60 backdrop-blur-md border border-[#d4af37]/20 shadow-2xl'}`}>
          <div className="flex justify-center gap-10 mb-16">
             {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star}
                  onClick={() => setRating(star)}
                  className={`transition-all duration-300 hover:scale-110 focus:outline-none group`}
                >
                   <Star 
                     size={isPMR ? 80 : 64} 
                     fill={star <= rating ? (isPMR ? '#000' : '#D4AF37') : 'none'}
                     className={`
                        ${star <= rating ? (isPMR ? 'text-black' : 'text-[#d4af37]') : (isPMR ? 'text-gray-400' : 'text-white/10 group-hover:text-white/40')}
                     `}
                     strokeWidth={1}
                   />
                </button>
             ))}
          </div>
          
          <textarea 
             placeholder="Partagez votre expérience..."
             value={comment}
             onChange={(e) => setComment(e.target.value)}
             className={`w-full h-64 p-8 mb-12 outline-none text-2xl resize-none bg-transparent border rounded-2xl transition-colors font-light
                ${isPMR 
                   ? 'text-black border-black placeholder-gray-500 focus:bg-gray-50' 
                   : 'text-white border-white/10 placeholder-white/20 focus:border-[#d4af37] focus:bg-white/5'}`}
          />

          <button 
             onClick={handleSubmit}
             disabled={rating === 0}
             className={`w-full py-8 uppercase tracking-[0.4em] text-xl font-bold border transition-all duration-500 rounded-2xl
                ${isPMR 
                   ? 'bg-black text-white hover:bg-white hover:text-black border-black disabled:opacity-50' 
                   : 'text-gold-shine border-[#d4af37] bg-[#d4af37]/10 hover:bg-[#d4af37] hover:text-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#d4af37]'}`}
          >
             Envoyer
          </button>
       </div>
    </div>
  );
};

// 8. EXHIBITORS SCREEN
const ExhibitorsScreen: React.FC<{ config: EventConfig; isPMR: boolean }> = ({ config, isPMR }) => (
  <div className="p-16 md:p-24 max-w-[95%] mx-auto pb-40">
    <div className="flex flex-col items-center mb-24 animate-slide-up text-center">
       <h2 className={`text-6xl md:text-8xl font-light uppercase tracking-widest ${isPMR ? 'text-black font-black' : 'text-white'}`}>Nos Exposants</h2>
       <div className={`mt-10 h-px w-40 ${isPMR ? 'bg-black h-2' : 'bg-gradient-to-r from-transparent via-[#d4af37] to-transparent'}`} />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {config.exhibitors.map((exhibitor, index) => (
        <div 
          key={exhibitor.id}
          style={{ animationDelay: `${index * 0.1}s` }}
          className={`relative p-12 animate-slide-up transition-all duration-500 group flex flex-col justify-between overflow-hidden rounded-3xl min-h-[300px]
             ${isPMR 
                ? 'bg-white border-4 border-black text-black hover:scale-[1.02]' 
                : 'bg-black/40 backdrop-blur-md border border-white/10 hover:border-[#d4af37] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]'}`}
        >
           {/* Decorative Top Line */}
           {!isPMR && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />}

           {/* Top Info */}
           <div>
              <div className="flex justify-between items-start mb-8">
                 <span className={`text-sm uppercase tracking-widest font-bold px-4 py-2 rounded-full
                    ${isPMR ? 'border border-black' : 'bg-white/5 text-[#d4af37] border border-[#d4af37]/20'}`}>
                    {exhibitor.category}
                 </span>
                 <div className={`flex items-center gap-3 text-lg uppercase tracking-wider font-bold ${isPMR ? '' : 'text-white/40 group-hover:text-white transition-colors'}`}>
                    <MapPin size={24} />
                    {exhibitor.location}
                 </div>
              </div>
              
              <h3 className={`text-4xl font-light uppercase tracking-wide mb-6 ${isPMR ? 'font-black' : 'text-white group-hover:text-gold-shine transition-colors'}`}>
                 {exhibitor.name}
              </h3>
              
              <p className={`text-xl leading-relaxed ${isPMR ? 'font-medium' : 'text-gray-400'}`}>
                 {exhibitor.description}
              </p>
           </div>
           
           {!isPMR && (
              <div className="mt-8 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-500">
                  <ArrowRight size={40} className="text-[#d4af37]" />
              </div>
           )}
        </div>
      ))}
    </div>
  </div>
);

// 9. NEXT EVENTS SCREEN
const NextEventsScreen: React.FC<{ isPMR: boolean, config: EventConfig }> = ({ isPMR, config }) => {
  const { topLabel, mainTitle, highlightText, backgroundImageUrl, items, qrCodeUrl, qrCodeLabel, qrCodeInstruction } = config.nextEvents;

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Background with Cityscape */}
      {!isPMR && (
        <div className="absolute inset-0 z-0">
           {backgroundImageUrl ? (
             <img 
                src={backgroundImageUrl} 
                className="w-full h-full object-cover opacity-30 grayscale"
                alt="Backdrop"
             />
           ) : (
             <div className="w-full h-full bg-black/50" />
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-luxury-black/20" />
           {/* Pattern Overlay */}
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
      )}

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-20 text-center">
         <div className="animate-slide-up mb-24">
            <h2 className={`text-xl uppercase tracking-[0.5em] mb-6 font-bold ${isPMR ? 'text-black' : 'text-gold-shine'}`}>{topLabel}</h2>
            <h1 className={`text-8xl md:text-9xl font-thin tracking-tight ${isPMR ? 'text-black font-black' : 'text-white drop-shadow-2xl'}`}>
               {mainTitle} <span className={isPMR ? '' : 'text-gold-static'}>{highlightText}</span>
            </h1>
         </div>

         <div className="flex flex-col md:flex-row gap-12 w-full max-w-[90%] justify-center">
            {items.map((item, idx) => (
              <div 
                 key={item.id}
                 style={{ animationDelay: `${idx * 0.1}s` }}
                 className={`flex-1 p-16 flex flex-col justify-between items-start animate-slide-up hover:scale-[1.02] transition-transform duration-500 min-w-[300px] rounded-3xl
                 ${isPMR 
                    ? 'bg-white border-4 border-black text-black' 
                    : 'bg-black/50 backdrop-blur-xl border border-[#d4af37]/30 hover:border-[#d4af37] shadow-2xl'}`}
              >
                 <div className="mb-12 text-left w-full">
                    <span className={`block text-lg uppercase tracking-[0.3em] mb-4 ${isPMR ? '' : 'text-[#d4af37]'}`}>{item.date}</span>
                    <h3 className={`text-5xl font-light ${isPMR ? 'font-black' : 'text-white'}`}>{item.city}</h3>
                    {/* NEW DESCRIPTION FIELD */}
                    <p className={`mt-6 text-2xl font-light ${isPMR ? 'text-black font-medium' : 'text-gray-300'}`}>
                      {item.description}
                    </p>
                 </div>
                 <div className={`w-full h-px ${isPMR ? 'bg-black h-2' : 'bg-gradient-to-r from-transparent via-white/20 to-transparent'}`} />
                 <div className="mt-12 self-end">
                     <ArrowRight size={64} className={isPMR ? '' : 'text-gold-shine'} />
                 </div>
              </div>
            ))}
         </div>

         {/* Call to Action / QR */}
         {qrCodeUrl && (
           <div className="mt-24 animate-slide-up delay-200 scale-125 origin-top">
              <div className={`flex items-center gap-12 p-8 pr-16 rounded-2xl backdrop-blur-md border
                 ${isPMR ? 'bg-black text-white border-black' : 'bg-black/80 border-[#d4af37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)]'}`}>
                 <div className={`p-4 bg-white rounded-xl flex items-center justify-center`}>
                    {/* Generates a simple QR Code from API */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrCodeUrl)}&color=000000&bgcolor=ffffff`}
                      alt="QR Code"
                      className="w-32 h-32 object-contain mix-blend-multiply"
                    />
                 </div>
                 <div className="text-left">
                    <p className={`text-lg uppercase tracking-[0.2em] mb-2 ${isPMR ? 'text-gray-300' : 'text-gold-shine'}`}>{qrCodeLabel}</p>
                    <p className={`text-3xl font-light ${isPMR ? '' : 'text-white'}`}>{qrCodeInstruction}</p>
                 </div>
              </div>
           </div>
         )}
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [config, setConfig] = useState<EventConfig>(INITIAL_CONFIG);
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(ScreenType.HOME);
  const [isPMR, setIsPMR] = useState(false);

  const navigate = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const togglePMR = () => setIsPMR(!isPMR);

  const handleFeedbackSubmit = (rating: number, comment: string) => {
    const newFeedback: FeedbackItem = {
       id: Date.now().toString(),
       date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
       rating,
       comment
    };
    setConfig(prev => ({
       ...prev,
       feedbacks: [newFeedback, ...(prev.feedbacks || [])]
    }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case ScreenType.HOME:
        return <HomeScreen config={config} onStart={() => navigate(ScreenType.MENU)} onTogglePMR={togglePMR} onAdmin={() => navigate(ScreenType.ADMIN)} isPMR={isPMR} />;
      case ScreenType.MENU:
        return <MenuScreen config={config} onNavigate={navigate} isPMR={isPMR} />;
      case ScreenType.PROGRAM:
        return <ProgramScreen config={config} isPMR={isPMR} />;
      case ScreenType.MAP:
        return <MapScreen isPMR={isPMR} config={config} />;
      case ScreenType.INFO:
        return <InfoScreen config={config} isPMR={isPMR} />;
      case ScreenType.FEEDBACK: 
        return <FeedbackScreen isPMR={isPMR} onNavigate={navigate} onSubmit={handleFeedbackSubmit} />;
      case ScreenType.NEXT_EVENTS: 
        return <NextEventsScreen isPMR={isPMR} config={config} />;
      case ScreenType.EXHIBITORS: // Integrated
        return <ExhibitorsScreen config={config} isPMR={isPMR} />;
      case ScreenType.ADMIN:
        return <AdminPanel config={config} onUpdateConfig={setConfig} onClose={() => navigate(ScreenType.HOME)} />;
      default:
        return <div className="p-10 text-white">Module en construction</div>;
    }
  };

  return (
    // Main Container - UPDATED ASPECT RATIO HANDLING TO FULL FILL
    <div className={`w-full h-full md:w-full md:h-full shadow-2xl overflow-hidden font-sans transition-colors duration-500
      ${isPMR ? 'bg-white' : 'bg-luxury-black'}`}>
      <Layout 
        currentScreen={currentScreen} 
        isPMR={isPMR} 
        onNavigate={navigate} 
        onTogglePMR={togglePMR} 
        config={config}
      >
        {renderScreen()}
      </Layout>
    </div>
  );
};

export default App;
