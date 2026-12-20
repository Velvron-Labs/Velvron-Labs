import { members } from './members';

// `team` decides where a project shows up:
//   'all'            -> on every member's portfolio
//   ['kofi', 'yaw']  -> only on theirs
// `sample: true` marks demo projects to replace with real ones. They are left
// off the landing page and labelled everywhere else.
export const projects = [
  {
    slug: 'carecore',
    title: 'CareCore Health',
    type: 'Healthcare',
    year: '2025',
    team: 'all',
    image: '/work/carecore.jpg',
    color: '#4f46e5',
    summary: 'Eye and hearing tests, a medical marketplace and live chat with doctors, in one place.',
    overview:
      'CareCore brings everyday health tools together so people do not need a different app for each one. Patients can run simple checks, talk to a professional and find what they need without starting over every time.',
    features: ['Eye and hearing tests in the browser', 'Real-time chat with doctors', 'Medical marketplace', 'Community forum and notifications'],
    stack: ['React', 'Firebase', 'WebRTC'],
    live: 'https://carecore.vercel.app',
  },
  {
    slug: 'studysphere',
    title: 'StudySphere',
    type: 'Education',
    year: '2025',
    team: 'all',
    image: '/work/studysphere.jpg',
    color: '#14b8a6',
    summary: 'A place to study together, with groups and messaging that cope with a dropped connection.',
    overview:
      'StudySphere is a learning platform for students who work better together. It installs like an app, has offline support, and keeps the front end and back end cleanly separated so each can grow on its own.',
    features: ['Study groups', 'Real-time messaging', 'Offline support as a PWA', 'Notifications'],
    stack: ['Next.js', 'Express', 'PostgreSQL', 'MongoDB', 'Socket.IO'],
    live: null,
  },
  {
    slug: 'elevate-resume',
    title: 'Elevate Resume',
    type: 'Productivity',
    year: '2025',
    team: ['kofi', 'yaw'],
    image: '/work/elevate.jpg',
    color: '#2dd4bf',
    summary: 'A resume builder that looks good to people and reads cleanly to hiring software.',
    overview:
      'Elevate takes the formatting fight out of writing a resume. You fill in what you have done, see the page update as you type, and export something an applicant tracking system can actually read.',
    features: ['Live preview while you type', 'Templates that suit hiring software', 'Export to several formats', 'Design customisation'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    live: 'https://elevate-resume.vercel.app',
  },
  {
    slug: 'campus-sale',
    title: 'Campus Sale',
    type: 'Marketplace',
    year: '2025',
    team: ['ama', 'esi'],
    image: '/work/campussale.jpg',
    color: '#2563eb',
    summary: 'Buy and sell on campus in Ghana, with the payment held in escrow.',
    overview:
      'Campus Sale is a marketplace for students. Payments go through escrow, sellers can be verified, and every listing shows which campus it is on, so the thing you want might be a short walk away.',
    features: ['Escrow payments', 'Real-time messaging', 'Listings by campus', 'Verified sellers'],
    stack: ['Next.js', 'Redis', 'PostgreSQL', 'MongoDB Atlas'],
    live: null,
  },
  {
    slug: 'sample-prism',
    title: 'Prism',
    type: 'Experiment',
    year: '2026',
    team: ['kofi'],
    image: null,
    color: '#a877b8',
    summary: 'Sample project. A browser toy for bending light through shapes you draw.',
    overview: 'Sample project. Replace this with something Kofi built alone.',
    features: ['Sample feature one', 'Sample feature two', 'Sample feature three'],
    stack: ['Three.js', 'GLSL'],
    live: null,
    sample: true,
  },
  {
    slug: 'sample-ledger',
    title: 'Ledger',
    type: 'Infrastructure',
    year: '2026',
    team: ['ama'],
    image: null,
    color: '#6b4a78',
    summary: 'Sample project. A small service that keeps money records honest.',
    overview: 'Sample project. Replace this with something Ama built alone.',
    features: ['Sample feature one', 'Sample feature two', 'Sample feature three'],
    stack: ['Node.js', 'PostgreSQL'],
    live: null,
    sample: true,
  },
  {
    slug: 'sample-grain',
    title: 'Grain',
    type: 'Brand',
    year: '2026',
    team: ['yaw'],
    image: null,
    color: '#a87a42',
    summary: 'Sample project. An identity for a neighbourhood bakery.',
    overview: 'Sample project. Replace this with something Yaw designed alone.',
    features: ['Sample feature one', 'Sample feature two', 'Sample feature three'],
    stack: ['Brand', 'Packaging'],
    live: null,
    sample: true,
  },
  {
    slug: 'sample-pocket',
    title: 'Pocket Market',
    type: 'Mobile',
    year: '2026',
    team: ['esi'],
    image: null,
    color: '#d97f63',
    summary: 'Sample project. A shopping list that works with no signal.',
    overview: 'Sample project. Replace this with something Esi made alone.',
    features: ['Sample feature one', 'Sample feature two', 'Sample feature three'],
    stack: ['React Native', 'SQLite'],
    live: null,
    sample: true,
  },
];

export const featured = projects.filter((p) => !p.sample);
export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const teamOf = (project) =>
  project.team === 'all' ? members : members.filter((m) => project.team.includes(m.slug));
export const projectsOf = (slug) =>
  projects.filter((p) => p.team === 'all' || p.team.includes(slug));
