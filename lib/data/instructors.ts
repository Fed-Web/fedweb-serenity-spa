import type { Instructor } from '@/components/bento/InstructorCard';

export const instructors: Instructor[] = [
  {
    name: 'Inês Moreira',
    discipline: 'Lead Therapist · Ritual Care',
    bio: 'Trained in Kyoto and Porto, Inês shapes each session around breath, warm stone and quiet attention. Her work draws on a decade of clinical massage and a long study of Japanese bathing rituals.',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
    yearsExperience: 12,
    href: '#team-ines',
  },
  {
    name: 'Lars Hovden',
    discipline: 'Sound & Breathwork Guide',
    bio: 'Lars leads our cedar room sessions with bowls forged in Bergen and a calm, deliberate cadence. His practice sits between somatic breathwork and the long Nordic tradition of listening to weather.',
    photo:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    yearsExperience: 9,
    href: '#team-lars',
  },
  {
    name: 'Yuki Arai',
    discipline: 'Movement & Restorative Yoga',
    bio: 'Yuki teaches with the patience of a craftsperson, holding shapes long enough for the body to remember itself. She studied under Kentaro Hoshino and brings a quiet, architectural eye to every class.',
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    yearsExperience: 7,
    href: '#team-yuki',
  },
];

export const featuredInstructor: Instructor = instructors[0];
