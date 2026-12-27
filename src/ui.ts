import type { Audience } from './content/pages';

export const icon = (name: string, className = '') =>
  `<i data-lucide="${name}" class="${className}" aria-hidden="true"></i>`;

export const onboarding = (audience: Audience, placement: string) =>
  `https://app.billding.it/ext-onboard?category=${audience}&utm_source=landing&utm_medium=${placement}&utm_campaign=${audience === 'private' ? 'privati' : 'business'}`;

export const button = (label: string, href: string, variant = '', extra = '') => {
  const classes = ['action'];
  if (variant.includes('button-small')) classes.push('action--compact');
  if (variant.includes('button-outline')) classes.push('action--outline');
  return `<a class="${classes.join(' ')}" href="${href}" ${extra}><span class="action-label">${label}</span></a>`;
};

/** The country name remains readable as one word, with three colored letter groups. */
export const italyFlag =
  '<span class="italy-flag"><span>It</span><span>al</span><span>ia</span></span>';
