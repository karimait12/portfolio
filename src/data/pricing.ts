export type PricingPlan = {
  id: 'start' | 'business' | 'scale';
  level: string;
  name: string;
  description: string;
  price: number;
  progress: number;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: 'start',
    level: 'LEVEL 1',
    name: 'START',
    description: 'For freelancers and new businesses that need to be found.',
    price: 299,
    progress: 25,
    features: [
      '1-page website',
      'Mobile-first design',
      'WhatsApp + contact form',
      'Basic Google setup',
      '1 round of changes',
    ],
    cta: 'Choose Start',
  },
  {
    id: 'business',
    level: 'LEVEL 2',
    name: 'BUSINESS',
    description: 'For local businesses that want clients every week.',
    price: 799,
    progress: 55,
    features: [
      'Up to 6 pages',
      'Custom design for your brand',
      'Booking or quote form',
      'Google Business profile',
      'On-page SEO',
      '2 rounds of changes',
    ],
    cta: 'Choose Business',
    featured: true,
  },
  {
    id: 'scale',
    level: 'LEVEL 3',
    name: 'SCALE',
    description: 'For brands that need a shop or custom system to grow.',
    price: 1499,
    progress: 100,
    features: [
      'E-commerce or custom system',
      'Admin dashboard',
      'Payments integration',
      'Advanced SEO + Analytics',
      '3 rounds of changes',
      'Priority support',
    ],
    cta: 'Choose Scale',
  },
];
