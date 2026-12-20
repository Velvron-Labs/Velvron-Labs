// SAMPLE DATA: swap the names, bios and skills for the real team, then set
// `sample: false` to remove the "Sample profile" label.
// `slug` is the page address (/team/kofi) and what projects.js refers to.
// `style` picks the portfolio design, `material` what their V is made of.
export const members = [
  {
    slug: 'kofi',
    name: 'Kofi Demo',
    role: 'Frontend and 3D',
    style: 'playground',
    material: 'glass',
    color: '#c9a5d6',
    intro: 'I build interfaces you want to poke at.',
    bio: 'Sample bio. Kofi looks after everything that moves: interface builds, 3D scenes and the small details you only notice when they are missing.',
    skills: ['React', 'Next.js', 'Three.js', 'GLSL', 'CSS', 'Motion', 'Accessibility', 'TypeScript'],
    sample: true,
  },
  {
    slug: 'ama',
    name: 'Ama Demo',
    role: 'Backend and systems',
    style: 'blueprint',
    material: 'wire',
    color: '#ffe7c4',
    intro: 'I draw the system before I build it.',
    bio: 'Sample bio. Ama designs the parts nobody sees: data models, APIs, payments and the plans for when something goes wrong.',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'Socket.IO', 'Firebase'],
    sample: true,
  },
  {
    slug: 'yaw',
    name: 'Yaw Demo',
    role: 'Product design and brand',
    style: 'editorial',
    material: 'paper',
    color: '#d8b98a',
    intro: 'Good design is mostly deciding what to leave out.',
    bio: 'Sample bio. Yaw turns a loose brief into something you can point at: flows, interfaces, type, colour and the words on the buttons.',
    skills: ['Product design', 'Design systems', 'Typography', 'Brand', 'Prototyping', 'UX writing'],
    sample: true,
  },
  {
    slug: 'esi',
    name: 'Esi Demo',
    role: 'Mobile and product',
    style: 'screens',
    material: 'clay',
    color: '#e79f86',
    intro: 'If it does not work on a phone, it does not work.',
    bio: 'Sample bio. Esi makes sure products feel right in one hand, on a small screen, on a patchy connection.',
    skills: ['PWAs', 'React Native', 'Offline first', 'Product strategy', 'User testing'],
    sample: true,
  },
];

export const getMember = (slug) => members.find((m) => m.slug === slug);
export const firstName = (member) => member.name.split(' ')[0];
