/**
 * Smoothly scrolls to a landing page section by ID without mutating the URL or reloading.
 * Respects the user's reduced-motion preference.
 */
export function scrollToSection(id) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior });
  }
}
