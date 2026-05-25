import type { Workshop } from '@/components/bento/WorkshopCard';

export const workshops: Workshop[] = [
  {
    title: 'Cedar Sound & Breath',
    date: 'Sat, June 14',
    time: '08:30 — 10:30',
    location: 'Studio II · Quiet Room',
    seats: 8,
    href: '#workshop-cedar-sound',
    tag: 'Last seats',
  },
  {
    title: 'Lavender Solstice',
    date: 'Fri, June 20',
    time: '19:00 — 21:00',
    location: 'Garden Pavilion · West',
    seats: 12,
    href: '#workshop-lavender-solstice',
    tag: 'New',
  },
  {
    title: 'Quiet Mornings',
    date: 'Sun, June 29',
    time: '07:00 — 08:30',
    location: 'Stone Bath · Lower Floor',
    seats: 6,
    href: '#workshop-quiet-mornings',
    tag: 'Limited',
  },
];

export const featuredWorkshop: Workshop = workshops[0];
