// Small inline icons for the HTML layouts. Line icons are drawn here; the GitHub mark
// comes from simple-icons.
import { siGithub } from 'simple-icons';

const line = (inner) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const solid = (inner) => `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${inner}</svg>`;

export const icons = {
  pin: line('<path d="M12 21.5s-6.8-6.4-6.8-11.6a6.8 6.8 0 0 1 13.6 0c0 5.2-6.8 11.6-6.8 11.6z"/><circle cx="12" cy="9.9" r="2.4"/>'),
  mail: line('<rect x="2.8" y="5" width="18.4" height="14" rx="2.2"/><path d="m3.6 7.2 8.4 6 8.4-6"/>'),
  globe: line('<circle cx="12" cy="12" r="9.2"/><ellipse cx="12" cy="12" rx="4" ry="9.2"/><path d="M2.8 12h18.4"/>'),
  github: solid(`<path d="${siGithub.path}"/>`),
  // "in" on a rounded square; the letters take the colour behind the icon.
  linkedin: solid(
    '<rect x="2" y="2" width="20" height="20" rx="3.2"/><g fill="var(--icon-bg, #fff)"><circle cx="7.3" cy="7.4" r="1.5"/><rect x="6.05" y="10.1" width="2.5" height="7.8"/><path d="M10.5 10.1h2.4v1.1c.5-.8 1.4-1.3 2.6-1.3 2.1 0 3 1.3 3 3.5v4.5H16v-4c0-1.1-.4-1.8-1.3-1.8-1 0-1.7.7-1.7 1.9v3.9h-2.5z"/></g>',
  ),
};

// Contact rows, in the order every layout shows them.
export const contactItems = (cv) => [
  { icon: 'pin', text: cv.location },
  { icon: 'mail', text: cv.email, url: `mailto:${cv.email}` },
  { icon: 'globe', text: cv.links[0].label, url: cv.links[0].url },
  { icon: 'github', text: cv.links[1].label, url: cv.links[1].url },
  { icon: 'linkedin', text: cv.links[2].label, url: cv.links[2].url },
];
