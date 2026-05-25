import type { PricingTier } from '@/components/sections/Pricing';

export const pricingTiers: PricingTier[] = [
  {
    id: 'visit',
    name: 'Visit',
    tagline: 'A single ritual, chosen by season.',
    price: '€120',
    period: '/ visit',
    features: [
      'One ritual of your choosing',
      'Linen robe and slippers provided',
      'Tea service in the quiet room',
      'Late checkout when the room allows',
    ],
    cta: 'Reserve a ritual',
    href: '#reserve',
  },
  {
    id: 'member',
    name: 'Member',
    tagline: 'A standing place at the studio.',
    price: '€280',
    period: '/ month',
    features: [
      'Two rituals each month, any pairing',
      'Cedar room access before opening',
      'Two guest passes per quarter',
      'Carry-over of unused visits to the next month',
      'Quiet line for last-minute openings',
    ],
    cta: 'Become a member',
    href: '#membership',
    highlighted: true,
  },
  {
    id: 'patron',
    name: 'Patron',
    tagline: 'A year held in our care.',
    price: '€3200',
    period: '/ year',
    features: [
      'Unlimited rituals across the calendar',
      'Priority booking on solstice retreats',
      'Private float room reserved on request',
      'Bespoke pairings with our head therapist',
      'Two seats at the spring and autumn suppers',
      'A small gift sent each season',
    ],
    cta: 'Speak to us',
    href: '#patron',
  },
];
