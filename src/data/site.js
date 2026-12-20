export const site = {
  name: 'Velvron Labs',
  url: 'https://velvronlabs.vercel.app',
  description:
    'Velvron Labs is a four-person studio in Accra that designs, builds and launches web products.',
  email: 'frimpongbrichmond@gmail.com',
  phone: '+233 (0) 54 869 7052',
  phoneHref: 'tel:+233548697052',
  location: '8th Floor, One Airport Square, Airport City, Accra, Ghana',
  github: 'https://github.com/Velvron-Labs',
};

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/about#team' },
  { label: 'Contact', href: '/contact' },
];

// The three shards of the logo double as the three things the studio does.
// `id` is also the name of the 3D pose that brings that shard forward.
export const services = [
  {
    id: 'design',
    title: 'Design',
    line: 'What it should be.',
    body: 'We work out who it is for and what it has to do, then draw it until the idea is obvious to someone seeing it for the first time.',
    items: ['Product and interface design', 'Prototypes you can click', 'Brand and design systems'],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    line: 'How it works.',
    body: 'Front end, back end and the awkward bits in between: payments, live chat, offline use, sign-in. Built so the next person can read it.',
    items: ['Web apps and PWAs', 'APIs and databases', 'Real-time and payments'],
  },
  {
    id: 'launch',
    title: 'Launch',
    line: 'Getting it out there.',
    body: 'Shipping is part of the job. We put it live, watch how it behaves on real phones and slow networks, and fix what we find.',
    items: ['Hosting and deployment', 'Speed and accessibility', 'Care after launch'],
  },
];
