export type NavLink = {
  label: string;
  href: string; // anchor like "#rituals"
};

export const navLinks: NavLink[] = [
  { label: 'Studio', href: '#studio' },
  { label: 'Rituals', href: '#rituals' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Stories', href: '#stories' },
  { label: 'Visit', href: '#visit' },
];
