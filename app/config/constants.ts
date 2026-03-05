// Brand Colors
export const COLORS = {
  primary: {
    gold: '#D4AF37',
    green: '#193D13',
  },
  neutral: {
    white: '#FFFFFF',
    lightGray: '#F8F5F0',
    gray: '#666666',
    darkGray: '#1a1a1a',
  },
  background: {
    light: '#F8F5F0',
    white: '#FFFFFF',
  },
} as const;

// Brand Information
export const BRAND = {
  name: "L'Empire de la Beauté",
  email: 'ErkinAI.tech.kz@gmail.com',
  instagram: {
    handle: '@ErkinAI_tech',
    url: 'https://instagram.com/ErkinAI_tech',
  },
  workingHours: 'Mon - Fri: 9:00 AM - 6:00 PM',
} as const;

// Navigation Menu Items
export const MENU_ITEMS = [
  { id: 'about', label: 'About', href: '/' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'help', label: 'Help', href: '/help' },
] as const;

// Animation Variants
export const ANIMATION_VARIANTS = {
  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  },
  fadeInDown: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  scaleIn: {
    initial: { scale: 0 },
    animate: { scale: 1 },
  },
} as const;
