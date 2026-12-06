// Single source of truth for the CV. Every layout in variants/ renders from this.
// Inline markup: **name** for a product or feature, ==figure== for a number a skimmer
// should catch, [text](url) for links.
import { existsSync, readFileSync } from 'node:fs';

// Details that stay out of the repository and off the public site, such as the phone
// number: private.json, next to this file and gitignored. Without it they are left out.
const privateFile = new URL('./private.json', import.meta.url);
const priv = existsSync(privateFile) ? JSON.parse(readFileSync(privateFile, 'utf8')) : {};

export const cv = {
  name: 'Paul-Louis Hery',
  role: 'Software Engineer',
  location: 'Zürich, Switzerland',
  email: 'paullouis.hery@gmail.com',
  phone: priv.phone,
  links: [
    { label: 'cv.plhery.com', url: 'https://cv.plhery.com' },
    { label: 'github.com/plhery', url: 'https://github.com/plhery' },
    { label: 'linkedin.com/in/plhery', url: 'https://www.linkedin.com/in/plhery' },
  ],

  summary:
    'I build AI tools for YouTube creators at Google, across web, Android, iOS and backend. Before that I was tech lead of Dashlane’s Password Changer, which drives a real browser to change passwords. Outside work I maintain the most used Twitter API client for Node.js and build side projects to try new technology.',

  work: [
    {
      org: 'Google',
      url: 'https://about.google/',
      logo: 'google',
      unit: 'YouTube',
      unitUrl: 'https://www.youtube.com/',
      place: 'Zürich',
      role: 'Software Engineer, Creator Storytelling',
      dates: 'Aug 2022 – present',
      groups: [
        {
          when: '2026',
          what: 'AI feedback and editing',
          figs: [
            ['10K+', 'creators a day use Get Feedback'],
            ['90%+', 'of them give it a thumbs-up'],
          ],
          items: [
            'Launched **[Get Feedback](https://www.youtube.com/watch?v=3CdBKNyUL40)** in the YouTube mobile app: AI feedback on a Short before it is published. ==10K+ creators a day==, ==90%+ thumbs-up==.',
            'Built agentic improvements into **[Ask Studio](https://support.google.com/youtube/answer/16291691)**, which uses audience drop-offs in past videos to improve new ones.',
            'Helped get **Smart Drafts**, a pre-publish video workspace, ready for launch. Now on AI video editing.',
          ],
        },
        {
          when: '2025',
          what: 'YouTube Inspiration, AI brainstorming',
          figs: [['Top 3%', 'front-end code contributor in YouTube Studio']],
          items: [
            'Built a new experience that helps creators find and develop video ideas.',
            '==Top 3%== front-end code contributor in YouTube Studio.',
          ],
        },
        {
          when: '2022–2024',
          what: 'YouTube Studio web infrastructure',
          figs: [['37 pages', 'load 500 ms+ faster at P50']],
          items: [
            'Made ==37 pages load 500 ms+ faster== (P50) through experiments.',
            'Designed and launched a new front-end i18n system.',
            'Built privacy-compliant dashboards and data pipelines for latency, code migrations and browser usage.',
          ],
        },
      ],
      also: 'Also on-call, and on the steering committee of Pride at Google Zürich.',
    },
    {
      org: 'Dashlane',
      url: 'https://www.dashlane.com/',
      logo: 'dashlane',
      place: 'Paris',
      role: 'Software Engineer and Tech Lead, Password Changer',
      dates: 'Nov 2019 – Jun 2022',
      items: [
        'Tech lead of the team that relaunched **Password Changer**: one click changes a password on a website, by automating a browser on the user’s computer, Android phone or iPhone. [Covered by The Verge](https://www.theverge.com/2021/3/11/22320467/dashlane-one-click-password-changer-autofill-machine-learning).',
        'Built on Dashlane’s machine-learning semantic engine to handle as many sites as possible. Earlier: R&D on that engine’s form detection, then in-browser interactions.',
      ],
    },
    {
      org: 'Criteo',
      url: 'https://www.criteo.com/',
      logo: 'criteo',
      place: 'Paris',
      role: 'Software Development Engineer',
      dates: 'Jul – Oct 2019',
      items: ['Full-stack (C#, AngularJS) on the tool that customises ads and renders them for each user.'],
    },
    {
      org: 'HubSpot',
      url: 'https://www.hubspot.com/',
      logo: 'hubspot',
      place: 'Dublin',
      role: 'Software Engineer, Marketing Email',
      dates: 'Jan 2018 – May 2019',
      datesNote: 'intern until Jul 2018',
      items: [
        'Helped build the new free drag-and-drop email editor ([Product Hunt](https://www.producthunt.com/posts/hubspot-free-email-marketing)) and its converter from the former editor.',
        'Built email address and domain verification, and improved the Marketing Email public API. React, Java.',
      ],
    },
  ],

  internships: [
    {
      org: 'Dashlane',
      url: 'https://www.dashlane.com/',
      logo: 'dashlane',
      place: 'Paris',
      dates: 'May – Aug 2017',
      text: 'Integrated DashIQ, Dashlane’s semantic engine, into Password Changer to cover more websites.',
    },
    {
      org: 'CallDesk',
      url: 'https://calldesk.ai/',
      logo: 'calldesk',
      place: 'Paris',
      dates: 'Jun – Sep 2016',
      text: 'Improved the AI of a virtual phone agent at a growing start-up: mined past calls for statistics to tune it, and cut its latency by ==1 second==.',
    },
  ],

  projects: [
    {
      name: 'twitter-api-v2',
      url: 'https://github.com/PLhery/node-twitter-api-v2',
      dates: '2020 – now',
      fig: ['2.1M', 'npm downloads a month'],
      short: 'The most used Twitter API client for Node.js. ==2.1M downloads a month==.',
      text: 'The most used Twitter API client for Node.js. ==2.1M downloads a month==, 1.5K GitHub stars.',
    },
    {
      name: 'Unfollow Monkey',
      url: 'https://unfollow-monkey.com',
      dates: '2013 – 2021',
      fig: ['500,000', 'weekly users at its peak'],
      short: 'Tells you when you lose a Twitter follower. ==500,000 weekly users== at its peak.',
      text: 'Tells you when your Twitter account loses a follower. ==500,000 weekly active users== at its peak, checked every 3 minutes.',
    },
    {
      name: 'X-Horoscope',
      url: 'https://x-horoscope.com',
      dates: '2024 – now',
      fig: ['$15,000', 'in its first month, when it went viral'],
      short: 'AI personality readings from social profiles. Went viral: ==$15,000== in its first month.',
      text: 'AI personality readings from public social profiles. Built in a few days, it went viral: ==$15,000 in its first month==.',
    },
    {
      name: 'Peek',
      url: 'https://peektracker.com',
      dates: '2026',
      fig: ['2,000', 'daily users'],
      short: 'New open-source parcel tracker. ==2,000 daily users==, growing 30% each week.',
      text: 'New open-source parcel tracker for iPhone, Android and the web, reading 5,500+ carriers. ==2,000 daily users==, growing 30% each week.',
    },
  ],
  earlier:
    'Earlier: Uzzy.me (2010–2013), Twitter automation built in high school, used by brands like Bouygues Telecom.',

  earlierProject: {
    name: 'Uzzy.me',
    url: 'https://uzzy.me/',
    dates: '2010 – 2013',
    text: 'Twitter automation built in high school, used by brands like Bouygues Telecom.',
  },

  contests: [
    // A line break in a result is kept by the layouts that stack contests.
    ['Google Hash Code', '2020', '12th of 784 in France,\n190th of 10,724 worldwide'],
    ['Meilleur Dev de France', '2019', '7th of 1,500'],
    ['Coding Battle, Le Shaker', '2017', '4th of 3,090'],
    ['Olympiades de Mathématiques', '2012', '1st of 639'],
    ['ACM ICPC SWERC', '2016', '13th of 60 teams'],
  ],

  education: [
    {
      school: 'INSA Lyon',
      url: 'https://www.insa-lyon.fr/',
      logo: 'insa',
      degree: 'MSc in Computer Science, Erasmus exchange at [Trinity College Dublin](https://www.tcd.ie/)',
      dates: '2013 – 2018',
    },
  ],

  talk: '[“Let’s reverse engineer dating apps”](https://www.youtube.com/watch?v=WskAWlQqmvc), [QueerJS](https://queerjs.com/) (and others), Nov 2020',
  languages: 'French (native), English (fluent), Spanish (basic)',
  stack: 'TypeScript, Python, Java, C++, SQL. React, Next.js, Node.js, PostgreSQL.',
  // One row per kind of skill, so the list reads as chosen. SQL is the language and
  // PostgreSQL the database: both stay, for keyword matching, on different rows.
  skills: [
    ['Languages', ['TypeScript', 'Python', 'Java', 'C++', 'SQL']],
    ['Web', ['React', 'Next.js', 'Node.js']],
    ['Infra', ['PostgreSQL', 'Docker', 'Grafana']],
    ['Strengths', ['Algorithms', 'LLM agents']],
  ],
  // The short list for the layouts that show skills as tags.
  tags: ['TypeScript', 'Python', 'Java', 'C++', 'SQL', 'React', 'Next.js', 'PostgreSQL'],
  spoken: [
    ['French', 'native'],
    ['English', 'fluent'],
    ['Spanish', 'basic'],
  ],
  tagline: 'Software Engineer at Google, YouTube',

  // Decimal years, for the two-track timeline.
  timeline: {
    from: 2010,
    to: 2027,
    study: [{ label: 'INSA Lyon, MSc', start: 2013.67, end: 2018.5 }],
    work: [
      { label: 'CallDesk', start: 2016.42, end: 2016.75, small: true },
      { label: 'Dashlane', start: 2017.33, end: 2017.67, small: true },
      { label: 'HubSpot', start: 2018.0, end: 2019.42 },
      { label: 'Criteo', start: 2019.5, end: 2019.83, small: true },
      { label: 'Dashlane', start: 2019.83, end: 2022.5 },
      { label: 'Google, YouTube', start: 2022.58, end: 2026.95 },
    ],
    // Captions under the clips that are too short to carry their own label.
    notes: [
      { label: 'Internships: CallDesk, Dashlane', at: 2017.05 },
      { label: 'Criteo', at: 2019.67 },
    ],
    projects: [
      [
        { label: 'Uzzy.me', start: 2010.2, end: 2013.4 },
        { label: 'Unfollow Monkey', start: 2013.5, end: 2021.9 },
        { label: 'Peek', start: 2026.55, end: 2026.95, labelBefore: true },
      ],
      [{ label: 'twitter-api-v2', start: 2020.5, end: 2026.95 }],
      [{ label: 'X-Horoscope', start: 2024.3, end: 2026.95 }],
    ],
  },
};

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

// Renders the inline markup. Each layout decides what a name and a figure look like.
export function inline(
  s,
  { name = (t) => `<b>${t}</b>`, figure = (t) => `<b>${t}</b>`, link = (t, u) => `<a href="${u}">${t}</a>` } = {},
) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, (_, t) => name(t))
    .replace(/==(.+?)==/g, (_, t) => figure(t))
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, t, u) => link(t, u));
}

// Plain text, for the machine-readable versions.
export const plain = (s) =>
  String(s)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/==(.+?)==/g, '$1')
    .replace(/\[(.+?)\]\((.+?)\)/g, '$1');
