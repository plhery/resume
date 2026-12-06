// Inline icons for the web page. They take the text colour of the element around them.

const line = (inner) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const solid = (inner) => `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${inner}</svg>`;

export const icons = {
  pin: line('<path d="M12 21.5s-6.8-6.4-6.8-11.6a6.8 6.8 0 0 1 13.6 0c0 5.2-6.8 11.6-6.8 11.6z"/><circle cx="12" cy="9.9" r="2.4"/>'),
  phone: line('<path d="M6.5 3.2h3.1l1.5 4-1.9 1.3a12.3 12.3 0 0 0 6.3 6.3l1.3-1.9 4 1.5v3.1a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.4a2 2 0 0 1 2-2.2z"/>'),
  mail: line('<rect x="2.8" y="5" width="18.4" height="14" rx="2.2"/><path d="m3.6 7.2 8.4 6 8.4-6"/>'),
  download: line('<path d="M12 3.5v11.2"/><path d="m7.4 10.4 4.6 4.6 4.6-4.6"/><path d="M4.5 19.8h15"/>'),
  // The GitHub mark, from Simple Icons (CC0).
  github: solid(
    '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  ),
  // "in" on a rounded square; the letters take the colour of the page behind the icon.
  linkedin: solid(
    '<rect x="2" y="2" width="20" height="20" rx="3.2"/><g fill="var(--bg, #fff)"><circle cx="7.3" cy="7.4" r="1.5"/><rect x="6.05" y="10.1" width="2.5" height="7.8"/><path d="M10.5 10.1h2.4v1.1c.5-.8 1.4-1.3 2.6-1.3 2.1 0 3 1.3 3 3.5v4.5H16v-4c0-1.1-.4-1.8-1.3-1.8-1 0-1.7.7-1.7 1.9v3.9h-2.5z"/></g>',
  ),
};
