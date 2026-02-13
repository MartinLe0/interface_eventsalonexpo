
import { EventConfig, ScreenType } from './types';

export const INITIAL_CONFIG: EventConfig = {
  eventName: "TECH HORIZON 2025",
  eventDate: "12 - 14 Octobre 2025",
  eventLocation: "Grand Palais Éphémère, Paris",
  welcomeMessage: "Bienvenue au sommet de l'innovation technologique.",
  logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
  homeBackgroundImageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
  primaryColor: "#2563eb",
  modules: [
    { 
      id: 'map', 
      type: ScreenType.MAP, 
      label: 'Plan Interactif', 
      subtitle: 'Orientez-vous',
      iconName: 'Map', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
    },
    { 
      id: 'prog', 
      type: ScreenType.PROGRAM, 
      label: 'Programme', 
      subtitle: 'Conférences & Talks',
      iconName: 'Calendar', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1000&auto=format&fit=crop"
    },
    { 
      id: 'exhib', 
      type: ScreenType.EXHIBITORS, 
      label: 'Exposants', 
      subtitle: 'Découvrir les stands',
      iconName: 'Users', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop"
    },
    { 
      id: 'feedback', 
      type: ScreenType.FEEDBACK, 
      label: 'Votre Avis', 
      subtitle: 'Exprimez-vous',
      iconName: 'MessageSquareHeart', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"
    },
    { 
      id: 'info', 
      type: ScreenType.INFO, 
      label: 'Infos Pratiques', 
      subtitle: 'Wifi, Horaires...',
      iconName: 'Info', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop"
    },
    { 
      id: 'next', 
      type: ScreenType.NEXT_EVENTS, 
      label: 'Prochaine Édition', 
      subtitle: 'World Tour 2026',
      iconName: 'Globe', 
      isEnabled: true,
      backgroundImageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1000&auto=format&fit=crop"
    },
  ],
  programItems: [
    { id: '1', date: '2025-10-12', time: '09:00', title: 'Ouverture des portes', speaker: 'Accueil', location: 'Hall Principal' },
    { id: '2', date: '2025-10-12', time: '10:30', title: 'Keynote: L\'avenir de l\'IA', speaker: 'Dr. Sarah Connor', location: 'Auditorium A' },
    { id: '3', date: '2025-10-12', time: '12:00', title: 'Pause Déjeuner Networking', speaker: '-', location: 'Espace Restauration' },
    { id: '4', date: '2025-10-12', time: '14:00', title: 'Workshop: React & Beyond', speaker: 'Jean Dupont', location: 'Salle 204' },
    { id: '5', date: '2025-10-13', time: '09:30', title: 'Petit-déjeuner Investisseurs', speaker: 'VC Partners', location: 'Lounge VIP' },
    { id: '6', date: '2025-10-13', time: '11:00', title: 'Panel: Green Tech', speaker: 'Experts Environnement', location: 'Auditorium B' },
    { id: '7', date: '2025-10-13', time: '15:00', title: 'Clôture & Remise des Prix', speaker: 'Jury', location: 'Grande Scène' },
  ],
  exhibitors: [
    { id: 'e1', name: 'NVIDIA Solutions', description: 'Leader mondial du calcul IA.', location: 'Stand A12', category: 'Hardware' },
    { id: 'e2', name: 'Vercel', description: 'Développez. Prévisualisez. Expédiez.', location: 'Stand B04', category: 'Cloud' },
    { id: 'e3', name: 'Boston Dynamics', description: 'Robots qui changent votre idée de ce que les robots peuvent faire.', location: 'Zone Demo', category: 'Robotique' },
    { id: 'e4', name: 'OpenAI', description: 'Recherche et déploiement d\'IA sécurisée.', location: 'Stand C01', category: 'Software' },
    { id: 'e5', name: 'Tesla Optimus', description: 'Démonstration robotique humanoïde.', location: 'Stand A01', category: 'Robotique' },
  ],
  feedbacks: [
    { id: 'f1', date: '12/10 14:30', rating: 5, comment: "Super événement, très inspirant !" },
    { id: 'f2', date: '12/10 16:00', rating: 4, comment: "La signalétique pourrait être améliorée." }
  ],
  infoContent: "Ouverture de 9h à 18h.\nWifi: TechHorizon_Guest (Mdp: event2025)\nToilettes et Secours situés dans le Hall Nord.",
  mapImageUrl: "https://www.dijon.fr/wp-content/uploads/sites/24/2025/04/parc_expo_plan_.jpg",
  mapKioskLocation: { x: 50, y: 80 },
  nextEvents: {
    topLabel: "L'Expérience Continue",
    mainTitle: "WORLD TOUR",
    highlightText: "2026",
    backgroundImageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2000&auto=format&fit=crop",
    items: [
      { id: 'ne1', city: 'NEW YORK', date: 'Printemps 2026', description: 'Javits Center' },
      { id: 'ne2', city: 'TOKYO', date: 'Automne 2026', description: 'Big Sight Exhibition' }
    ],
    qrCodeUrl: "https://www.techhorizon-event.com/2026-preregistration",
    qrCodeLabel: "Avant-Première",
    qrCodeInstruction: "Scannez pour être notifié"
  }
};
