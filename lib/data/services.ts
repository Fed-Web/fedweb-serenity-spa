import type { Service } from '@/components/sections/Services';

export const services: Service[] = [
  {
    id: 'ritual-stone',
    number: '01',
    title: 'Stone Ritual',
    description:
      'Warm basalt rests along the spine while slow hands work in long, deliberate strokes. Linen is changed between passes; the room stays low and quiet.',
    duration: '75 — 90 min',
    fromPrice: 'from €160',
    href: '#ritual-stone',
  },
  {
    id: 'cedar-sound',
    number: '02',
    title: 'Cedar Sound',
    description:
      'A breathwork hour scored by singing bowls and low cedar resonance. You lie still, eyes closed, while sound moves through the chest and softens the jaw.',
    duration: '60 min',
    fromPrice: 'from €110',
    href: '#cedar-sound',
  },
  {
    id: 'salt-fire',
    number: '03',
    title: 'Salt and Fire',
    description:
      'Three rounds between birch sauna, salt-water plunge, and a wool blanket by the hearth. Tea is poured between cycles. Skin learns the shift.',
    duration: '90 min',
    fromPrice: 'from €140',
    href: '#salt-fire',
  },
  {
    id: 'still-hour',
    number: '04',
    title: 'Still Hour',
    description:
      'A private float room, lit only by candle. Saline holds the body; breath slows on its own. You leave when you are ready, not before.',
    duration: '60 min',
    fromPrice: 'from €120',
    href: '#still-hour',
  },
];
