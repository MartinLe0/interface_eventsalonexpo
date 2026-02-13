
// Define the shape of our Event Configuration
// This is the "State" that the Admin can modify (restricted)

export enum ScreenType {
  HOME = 'HOME',
  MENU = 'MENU',
  MAP = 'MAP',
  PROGRAM = 'PROGRAM',
  EXHIBITORS = 'EXHIBITORS',
  INFO = 'INFO',
  FEEDBACK = 'FEEDBACK',
  NEXT_EVENTS = 'NEXT_EVENTS', // New module
  ADMIN = 'ADMIN'
}

export interface EventModule {
  id: string;
  type: ScreenType;
  label: string;
  subtitle?: string; // Ajout d'un sous-titre pour l'affichage
  iconName: string; // Lucide icon name
  isEnabled: boolean;
  backgroundImageUrl?: string; // New: Image for the tile
}

export interface Exhibitor {
  id: string;
  name: string;
  description: string;
  location: string; // e.g., Stand A12
  category: string;
}

export interface FeedbackItem {
  id: string;
  date: string;
  rating: number;
  comment: string;
}

export interface ProgramItem {
  id: string;
  date: string; // Format YYYY-MM-DD
  time: string;
  title: string;
  speaker: string;
  location: string;
}

// Configuration spécifique pour le module "Prochaine Édition"
export interface NextEventItem {
  id: string;
  city: string;
  date: string;
  description: string; // Ajout de la description
}

export interface NextEventsConfig {
  topLabel: string; // ex: "L'Expérience Continue"
  mainTitle: string; // ex: "WORLD TOUR"
  highlightText: string; // ex: "2026"
  backgroundImageUrl: string;
  items: NextEventItem[];
  qrCodeUrl: string; // URL de destination (si vide, pas de QR affiché)
  qrCodeLabel: string; // ex: "Avant-Première"
  qrCodeInstruction: string; // ex: "Scannez pour être notifié"
}

export interface EventConfig {
  eventName: string;
  eventDate: string;
  eventLocation: string;
  welcomeMessage: string;
  logoUrl: string; 
  homeBackgroundImageUrl: string; // New: Background for Home screen
  primaryColor: string; // Hex code
  modules: EventModule[];
  // Content for specific modules
  programItems: ProgramItem[];
  exhibitors: Exhibitor[]; 
  feedbacks: FeedbackItem[]; // New: Store user feedbacks
  infoContent: string;
  // Map configuration
  mapImageUrl: string;
  mapKioskLocation: { x: number; y: number } | null;
  // Next Events Configuration
  nextEvents: NextEventsConfig;
}

export interface AppState {
  currentScreen: ScreenType;
  isPMR: boolean; // Accessibilité / Reduced Mobility
  lang: 'FR' | 'EN';
  config: EventConfig;
}
