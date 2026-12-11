import { compactMobileMedia } from './media';

type FooterDisclosure = {
  column: HTMLElement;
  title: HTMLElement;
  links: HTMLUListElement;
  expanded: boolean;
  details?: HTMLDetailsElement;
  titleMarker?: Comment;
  linksMarker?: Comment;
};

/** Keep optional navigation and answers available without making the mobile page a directory. */
export function initMobileDisclosures() {
  const compact = matchMedia(compactMobileMedia);
  const footer = document.querySelector<HTMLElement>('.footer');
  const socialColumn = footer?.querySelector<HTMLElement>('.footer-socials')?.parentElement;
  const footerGroups: FooterDisclosure[] = [];

  footer?.querySelectorAll<HTMLElement>('.footer-top > .footer-col').forEach((column) => {
    const title = column.querySelector<HTMLElement>(':scope > .footer-col-title');
    const links = column.querySelector<HTMLUListElement>(':scope > ul');
    if (title && links) footerGroups.push({ column, title, links, expanded: false });
  });

  const mountFooter = (group: FooterDisclosure) => {
    if (group.details) return;
    const active = document.activeElement as HTMLElement | null;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const label = document.createElement('span');
    const titleMarker = document.createComment('mobile footer title');
    const linksMarker = document.createComment('mobile footer links');
    label.textContent = group.title.textContent?.trim() || '';
    summary.append(label);
    summary.insertAdjacentHTML(
      'beforeend',
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    );
    details.className = 'mobile-footer-group';
    details.open = group.expanded || Boolean(active && group.links.contains(active));
    group.title.replaceWith(titleMarker);
    group.links.replaceWith(linksMarker);
    details.append(summary, group.links);
    group.column.append(details);
    group.details = details;
    group.titleMarker = titleMarker;
    group.linksMarker = linksMarker;
    if (active && group.links.contains(active)) active.focus({ preventScroll: true });
  };

  const restoreFooter = (group: FooterDisclosure) => {
    if (!group.details) return;
    const active = document.activeElement as HTMLElement | null;
    const focusTarget =
      active && group.details.contains(active)
        ? group.links.contains(active)
          ? active
          : group.links.querySelector<HTMLAnchorElement>('a')
        : null;
    group.expanded = group.details.open;
    group.titleMarker?.replaceWith(group.title);
    group.linksMarker?.replaceWith(group.links);
    group.details.remove();
    group.details = undefined;
    group.titleMarker = undefined;
    group.linksMarker = undefined;
    focusTarget?.focus({ preventScroll: true });
  };

  const faq = document.querySelector<HTMLElement>('.faq-list');
  const questions = [...(faq?.querySelectorAll<HTMLDetailsElement>('.faq-item') || [])];
  const priorityIndexes =
    document.documentElement.dataset.audience === 'business' ? [0, 1, 3] : [0, 3, 6];
  const priority = priorityIndexes.map((index) => questions[index]).filter(Boolean);
  const mobileQuestions = [
    ...priority,
    ...questions.filter((question) => !priority.includes(question)),
  ];
  const remaining = mobileQuestions.slice(3);
  const originalNumbers = new Map(
    questions.map((question) => [
      question,
      question.querySelector('.faq-number')?.textContent || '',
    ]),
  );
  let allQuestionsVisible = false;
  let faqCompactMode: boolean | undefined;
  let faqToggle: HTMLButtonElement | undefined;
  let faqLabel: HTMLSpanElement | undefined;
  if (remaining.length) {
    faqToggle = document.createElement('button');
    faqLabel = document.createElement('span');
    faqToggle.type = 'button';
    faqToggle.className = 'mobile-faq-toggle';
    faqToggle.hidden = true;
    remaining.forEach((question) => {
      if (!question.id) question.id = `faq-extra-question-${questions.indexOf(question) + 1}`;
    });
    faqToggle.setAttribute('aria-controls', remaining.map((question) => question.id).join(' '));
    faqToggle.append(faqLabel);
    faqToggle.insertAdjacentHTML(
      'beforeend',
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    );
    // The control stays still when answers appear beneath it; focus and reading position stay put.
    questions[2].after(faqToggle);
    faqToggle.addEventListener('click', () => {
      allQuestionsVisible = !allQuestionsVisible;
      if (!allQuestionsVisible) faqToggle?.focus({ preventScroll: true });
      updateFaq();
    });
  }

  const updateFaq = () => {
    if (!faqToggle || !faqLabel) return;
    const active = document.activeElement as HTMLElement | null;
    if (faqCompactMode !== compact.matches) {
      const retainFocus = active && faq?.contains(active);
      const orderedQuestions = compact.matches ? mobileQuestions : questions;
      const fragment = document.createDocumentFragment();
      orderedQuestions.forEach((question, index) => {
        const number = question.querySelector('.faq-number');
        if (number)
          number.textContent = compact.matches
            ? String(index + 1).padStart(2, '0')
            : originalNumbers.get(question) || '';
        fragment.append(question);
        if (index === 2) fragment.append(faqToggle!);
      });
      faq?.append(fragment);
      faqCompactMode = compact.matches;
      if (retainFocus) active.focus({ preventScroll: true });
    }
    if (compact.matches && remaining.some((question) => active && question.contains(active)))
      allQuestionsVisible = true;
    remaining.forEach((question) => {
      question.hidden = compact.matches && !allQuestionsVisible;
    });
    faqToggle.setAttribute('aria-expanded', String(allQuestionsVisible));
    faqLabel.textContent = allQuestionsVisible
      ? 'Mostra meno domande'
      : `Mostra tutte le domande (${questions.length})`;
    if (!compact.matches && active === faqToggle)
      questions[2].querySelector<HTMLElement>('summary')?.focus({ preventScroll: true });
    faqToggle.hidden = !compact.matches;
  };

  const update = () => {
    footer?.classList.toggle('footer-is-compact', compact.matches);
    socialColumn?.classList.toggle('mobile-footer-social', compact.matches);
    footerGroups.forEach(compact.matches ? mountFooter : restoreFooter);
    updateFaq();
  };
  compact.addEventListener('change', update);
  update();
}
