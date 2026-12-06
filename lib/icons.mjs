// Inline icons for the web page. They take the text colour of the element around them.

const line = (inner) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const solid = (inner) => `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${inner}</svg>`;

export const icons = {
  // The contact icons are filled, like the ones in the PDF.
  pin: solid('<path fill-rule="evenodd" d="M12 22.6s-7.4-6.9-7.4-12.7a7.4 7.4 0 0 1 14.8 0c0 5.8-7.4 12.7-7.4 12.7zm0-9.9a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z"/>'),
  phone: solid('<path d="M6.3 2.6h3.4a1 1 0 0 1 .9.7l1.4 3.8a1 1 0 0 1-.4 1.2l-1.5 1a11.6 11.6 0 0 0 4.6 4.6l1-1.5a1 1 0 0 1 1.2-.4l3.8 1.4a1 1 0 0 1 .7.9v3.4a2.4 2.4 0 0 1-2.7 2.4A17.6 17.6 0 0 1 3.9 5.3a2.4 2.4 0 0 1 2.4-2.7z"/>'),
  // The fold of the envelope is cut out in the colour of the page behind the icon.
  mail: solid('<rect x="2" y="4.3" width="20" height="15.4" rx="2.4"/><path d="M1.2 6.7 12 14l10.8-7.3" fill="none" stroke="var(--bg, #fff)" stroke-width="1.7" stroke-linejoin="round"/>'),
  // A page with a folded corner, for the button that opens the PDF.
  file: line('<path d="M13.6 3.2H7.4a2 2 0 0 0-2 2v13.6a2 2 0 0 0 2 2h9.2a2 2 0 0 0 2-2V8.2z"/><path d="M13.6 3.2v5h5"/><path d="M8.9 13.1h6.2M8.9 16.7h6.2"/>'),
  // The GitHub mark, from Simple Icons (CC0).
  github: solid(
    '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  ),
  // "in" on a rounded square; the letters take the colour of the page behind the icon.
  linkedin: solid(
    '<rect x="2" y="2" width="20" height="20" rx="3.2"/><g fill="var(--bg, #fff)"><circle cx="7.3" cy="7.4" r="1.5"/><rect x="6.05" y="10.1" width="2.5" height="7.8"/><path d="M10.5 10.1h2.4v1.1c.5-.8 1.4-1.3 2.6-1.3 2.1 0 3 1.3 3 3.5v4.5H16v-4c0-1.1-.4-1.8-1.3-1.8-1 0-1.7.7-1.7 1.9v3.9h-2.5z"/></g>',
  ),
};
