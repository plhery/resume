// Single source of truth for the CV. The PDF and the web page both render from this.
// Inline markup: **name** for a product or feature, ==figure== for a number a skimmer
// should catch, [text](url) for a link. Links are clickable but look like the text around
// them; [[text]](url) is the exception, underlined to invite a click. A name or a figure
// may wrap a link.
import { existsSync, readFileSync } from 'node:fs';

// Everything written here is public: it is in the repository, on the web page and in the
// PDF that the page offers.
export const cv = {
  name: 'Paul-Louis Hery',
  role: 'Software Engineer',
  tagline: 'Software Engineer at Google, YouTube',
  location: 'Zürich, Switzerland',
  email: 'paullouis.hery@gmail.com',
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
          items: [
            'Launched **[Get Feedback](https://www.youtube.com/watch?v=3CdBKNyUL40)** in the YouTube mobile app: AI feedback on a Short before it is published. ==10K+ creators a day==, ==90%+ thumbs-up==.',
            'Built agentic improvements into **[Ask Studio](https://support.google.com/youtube/answer/16291691)**, which uses audience drop-offs in past videos to improve new ones.',
            'Helped get **Smart Drafts**, a pre-publish video workspace, ready for launch. Now on AI video editing.',
          ],
        },
        {
          when: '2025',
          what: 'YouTube Inspiration, AI brainstorming',
          items: [
            'Built a new experience that helps creators find and develop video ideas.',
            '==Top 3%== front-end code contributor in YouTube Studio.',
          ],
        },
        {
          when: '2022–2024',
          what: 'YouTube Studio web infrastructure',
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
        'Tech lead of the team that relaunched **Password Changer**: one click changes a password on a website, by automating a browser on the user’s computer, Android phone or iPhone. [[Covered by The Verge]](https://www.theverge.com/2021/3/11/22320467/dashlane-one-click-password-changer-autofill-machine-learning).',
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
      text: 'Improved the AI of a virtual phone agent at a growing start-up: for instance, found ways to cut each turn’s latency by ==1 second==.',
    },
  ],

  projects: [
    {
      name: 'twitter-api-v2',
      url: 'https://github.com/PLhery/node-twitter-api-v2',
      dates: '2020 – now',
      text: 'The most used Twitter API client for Node.js. ==2.1M downloads a month==.',
    },
    {
      name: 'Unfollow Monkey',
      url: 'https://unfollow-monkey.com',
      dates: '2013 – now',
      text: 'Tells you when you lose a Twitter follower. ==500,000 weekly users== at its peak.',
    },
    {
      name: 'X-Horoscope',
      url: 'https://x-horoscope.com',
      dates: '2024 – now',
      text: 'AI personality readings from social profiles. Went viral: ==$15,000== in its first month.',
    },
    {
      name: 'Peek',
      url: 'https://peektracker.com',
      dates: '2026',
      text: 'Open-source, AI-ready parcel tracker. ==2,000 daily users==, growing 40% each week.',
    },
    {
      name: 'Uzzy.me',
      url: 'https://uzzy.me/',
      dates: '2010 – 2013',
      text: 'Twitter automation built in high school, used by brands like Bouygues Telecom.',
    },
  ],

  contests: [
    // [name, year, result]. A line break in a result is kept.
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

  // One row per kind of skill, so the list reads as chosen. SQL is the language and
  // PostgreSQL the database: both stay, for keyword matching, on different rows.
  skills: [
    ['Languages', ['TypeScript', 'Python', 'Java', 'C++', 'SQL']],
    ['Web', ['React', 'Next.js', 'Node.js']],
    ['Infra', ['PostgreSQL', 'Docker', 'Grafana']],
    ['Strengths', ['Algorithms', 'LLM agents']],
  ],
  languages: 'French (native), English (fluent), Spanish (basic)',
  talk: '[“Let’s reverse engineer dating apps”](https://www.youtube.com/watch?v=WskAWlQqmvc), [QueerJS](https://queerjs.com/) (and others), Nov 2020',
};

// The CV with the details that stay private, for the PDF you send yourself. They come from
// private.json, next to this file and gitignored, for example { "phone": "+41 ..." }.
const privateFile = new URL('./private.json', import.meta.url);
export const full = { ...cv, ...(existsSync(privateFile) ? JSON.parse(readFileSync(privateFile, 'utf8')) : {}) };

// The inline markup without its marks, for metadata.
export const plain = (s) =>
  String(s)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/==(.+?)==/g, '$1')
    .replace(/\[\[(.+?)\]\]\((.+?)\)/g, '$1')
    .replace(/\[(.+?)\]\((.+?)\)/g, '$1');
