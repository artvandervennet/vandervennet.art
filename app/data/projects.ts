export interface Project {
  id: string
  title: string
  text: string[]
  /** One link per canvas: the whole card follows it. */
  href?: string
  tags: string[]
  /** Who else made it: plain text, and people with a site of their own as links. */
  credits?: Array<string | Person>
}

export interface Person {
  name: string
  href: string
}

// The people I credit more than once. Those with a site of their own are linked there;
// the others on LinkedIn.
const bart: Person = { name: 'Bart Delrue', href: 'https://ctrlaltdelrue.be/' }
const michiel: Person = { name: 'Michiel Van de Velde', href: 'https://michielvandevelde.com/' }
const robin: Person = { name: 'Robin Leytens', href: 'https://www.linkedin.com/in/robin-leytens-644a89379/' }
const jelle: Person = { name: 'Jelle Fauconnier', href: 'https://www.linkedin.com/in/jelle-fauconnier-ba143a268/' }
const antje: Person = { name: 'Antje Meiresonne', href: 'https://www.linkedin.com/in/antje-meiresonne/' }
const sander: Person = { name: 'Sander Bockstaele', href: 'https://www.linkedin.com/in/sander-bockstaele-06127b283/' }
const kilian: Person = { name: 'Kilian Leroy', href: 'https://www.linkedin.com/in/kilian-leroy-a626741a3/' }

export const projects: Project[] = [
  {
    id: 'artui',
    title: 'Artui',
    text: [
      'A component library that complains when you build something inaccessible. The components are custom elements, so they work in plain HTML and in any framework. In React and Vue a missing alt text or heading level is a TypeScript error. Everywhere else the element turns red while you develop and names the WCAG rule you broke.',
      'It comes with a shadcn-style CLI that copies the components into your project, and an MCP server, so AI coding assistants know them too. It began as my bachelor’s thesis, as a React library.',
    ],
    href: 'https://artui.vandervennet.art',
    tags: ['Web components', 'TypeScript', 'Accessibility'],
    credits: ['Under the great mentorship of ', bart, '.'],
  },
  {
    id: 'pakske',
    title: 'Pakske',
    text: [
      'A wishlist site for family and friends. You make a list and share the link. The people who buy for you tick what they are getting and leave each other notes, and you see none of it.',
      'Open source, in Dutch and English, built with Nuxt and SQLite. It runs on a Raspberry Pi at home, next to this site.',
    ],
    href: 'https://pakske.vandervennet.art',
    tags: ['Nuxt', 'TypeScript', 'SQLite'],
  },
  {
    id: 'odyfeed',
    title: 'Odyfeed',
    text: [
      'The Odyssey as a Twitter-style feed. Every character has their own Solid Pod, and posts travel over ActivityPub like on the fediverse.',
      'A hobby project, and my excuse to find out how decentralised protocols work.',
    ],
    href: 'https://odyfeed.vandervennet.art',
    tags: ['Solid', 'ActivityPub', 'Linked data'],
  },
  {
    id: 'rabot-pd',
    title: 'Rabot PD',
    text: [
      'A city game I made with friends, for fun. The criminals go around the school collecting weapons and bombs to get all the money out of the safe. The police have to find and capture them first.',
      'Built in the spring of 2025, with Vue and Ionic for the app and NestJS behind it.',
    ],
    href: 'https://github.com/artvandervennet/rabotpd-frontend',
    tags: ['Vue', 'Ionic', 'NestJS', 'TypeScript'],
    credits: ['With ', jelle, ', ', sander, ' and ', robin, '.'],
  },
  {
    id: 'bobber',
    title: 'Bobber',
    text: [
      'An app for keeping track of how much alcohol you drink, with a social side: you can see how much your friends had, too.',
      'One codebase for the web and Android, built with Ionic, Vue and Capacitor.',
    ],
    tags: ['Ionic', 'Vue', 'Capacitor'],
    credits: [kilian, ' and I came up with the idea together.'],
  },
  {
    id: 'dengue',
    title: 'Dengue early warning',
    text: [
      'A dashboard that visualises dengue data and shows where the trends are heading, so an outbreak can be stopped before it spreads further.',
      'I worked on both the front end and the back end.',
    ],
    tags: ['Dashboard', 'Front end', 'Back end'],
    credits: ['With ', michiel, ', ', robin, ', ', jelle, ', ', sander, ' and ', antje, '.'],
  },
]
