import { site, services } from '@/data/site';
import { members, firstName } from '@/data/members';
import { projects, projectsOf, teamOf } from '@/data/projects';

// Each reply is { text, list?, links?, effect?, intro?, clear? }.
// `effect` is sent to the 3D logo.
const link = (label, href) => ({ label, href });

const commands = {
  help: () => ({
    text: 'You can ask in plain words, or use one of these:',
    list: [
      'projects: what we have made',
      'team: who we are',
      'services: what we do',
      'hire: start a project with us',
      'open carecore: go to any project or person',
      'break, build, spin: play with the logo',
      'intro: watch the logo draw itself again',
      'clear: start over',
    ],
  }),
  projects: () => ({
    text: 'Here is what we have made. Pick one to read about it.',
    links: projects.filter((p) => !p.sample).map((p) => link(p.title, `/work/${p.slug}`)),
  }),
  team: () => ({
    text: 'There are four of us. Everyone has their own page, and they look nothing alike.',
    links: members.map((m) => link(`${firstName(m)}, ${m.role.toLowerCase()}`, `/team/${m.slug}`)),
  }),
  services: () => ({
    text: 'Three things, the same as the pieces of our logo:',
    list: services.map((s) => `${s.title}: ${s.items.join(', ').toLowerCase()}`),
  }),
  hire: () => ({
    text: 'We would like that. Tell us what you are making and we will reply by email.',
    links: [link('Open the contact form', '/contact'), link(site.email, `mailto:${site.email}`)],
    effect: 'nudge',
  }),
  where: () => ({ text: site.location }),
  about: () => ({ text: site.description, links: [link('More about us', '/about')] }),
  break: () => ({ text: 'Careful. Type "build" to put it back.', effect: 'burst' }),
  build: () => ({ text: 'There. Good as new.', effect: 'build' }),
  spin: () => ({ text: 'Wheee.', effect: 'spin' }),
  intro: () => ({ text: 'Rolling.', intro: true }),
  hello: () => ({ text: 'Hello! Ask what we do, who we are, or type "break" if you are feeling destructive.', effect: 'nudge' }),
  thanks: () => ({ text: 'Any time.' }),
  price: () => ({
    text: 'It depends on the project, so we would rather hear about it first than guess.',
    links: [link('Tell us about it', '/contact')],
  }),
  joke: () => ({ text: 'Our logo has three pieces and there are four of us. Nobody will say who is missing.', effect: 'spin' }),
  clear: () => ({ clear: true }),
};

// Plain words that lead to a command. First match wins.
const phrases = [
  [/^(\?|menu|commands?)$|what can (i|you)/, 'help'],
  [/\b(cost|price|pricing|budget|how much|rates?)\b/, 'price'],
  [/\b(hire|contact|email|quote|talk|call|phone|start)\b/, 'hire'],
  [/\b(projects?|work|portfolio|made|built|examples?|ls)\b/, 'projects'],
  [/\b(team|who|people|members|staff)\b/, 'team'],
  [/\b(services?|offer|skills|do you do)\b/, 'services'],
  [/\b(where|location|address|office|based|accra|ghana)\b/, 'where'],
  [/\b(about|velvron|company|studio)\b/, 'about'],
  [/\b(explode|smash|destroy|throw)\b/, 'break'],
  [/\b(fix|repair|assemble|together)\b/, 'build'],
  [/\b(joke|funny|laugh)\b/, 'joke'],
  [/^(hi|hey|hello|yo|hiya|good (morning|afternoon|evening))\b/, 'hello'],
  [/\b(thanks|thank you|cheers|bye)\b/, 'thanks'],
];

const tidy = (s) => s.toLowerCase().replace(/[^a-z0-9? ]/g, ' ').replace(/\s+/g, ' ').trim();

function findThing(text) {
  const words = text.split(' ');
  const person = members.find((m) => words.includes(firstName(m).toLowerCase()));
  if (person) {
    return {
      text: `${person.name}, ${person.role.toLowerCase()}. Worked on ${projectsOf(person.slug).map((p) => p.title).join(', ')}.`,
      links: [link(`Open ${firstName(person)}'s page`, `/team/${person.slug}`)],
    };
  }
  const squashed = text.replace(/ /g, '');
  const project = projects.find((p) => {
    const title = tidy(p.title);
    return squashed.includes(title.replace(/ /g, '')) || squashed.includes(title.split(' ')[0]);
  });
  if (project) {
    return {
      text: `${project.title}. ${project.summary} Built by ${teamOf(project).map(firstName).join(', ')}.`,
      links: [
        link('Read about it', `/work/${project.slug}`),
        ...(project.live ? [link('Visit the site', project.live)] : []),
      ],
    };
  }
  return null;
}

export function run(input) {
  const text = tidy(input);
  if (!text) return null;
  if (Object.hasOwn(commands, text)) return commands[text]();
  const thing = findThing(text);
  if (thing) return thing;
  const first = text.split(' ')[0];
  if (Object.hasOwn(commands, first)) return commands[first]();
  const match = phrases.find(([pattern]) => pattern.test(text));
  if (match) return commands[match[1]]();
  return { text: `I do not know "${input.trim().slice(0, 60)}" yet. Try "help", or ask a person.`, links: [link('Ask a person', '/contact')] };
}

const vocabulary = [
  ...Object.keys(commands),
  ...members.map((m) => firstName(m).toLowerCase()),
  ...projects.filter((p) => !p.sample).map((p) => `open ${p.title.toLowerCase()}`),
];
export const complete = (input) => {
  const text = input.toLowerCase();
  return text ? vocabulary.find((w) => w.startsWith(text) && w !== text) || '' : '';
};

export const suggestions = ['projects', 'team', 'services', 'hire', 'break', 'build', 'joke'];
