import { compactMobileMedia } from './media';
import { plans } from './content/pages';

const check =
  '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrow =
  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const shield =
  '<svg class="mobile-guarantee-mark" viewBox="0 0 48 52" fill="none" aria-hidden="true"><path d="M24 3 43 10v15c0 11-9 19-19 24C14 44 5 36 5 25V10L24 3Z" stroke="currentColor" stroke-width="1.5"/><path d="m16 25 6 6 12-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** A readable mobile plan at a time, with the same concise protection on every screen. */
export function initMobilePricing() {
  const section = document.querySelector<HTMLElement>('.pricing-section');
  const grid = section?.querySelector<HTMLElement>('.pricing-grid');
  if (!section || !grid) return;
  const compact = matchMedia(compactMobileMedia);
  const desktopActions = [...grid.querySelectorAll<HTMLAnchorElement>('.action')];
  const guarantee = section.querySelector<HTMLElement>('.guarantee-card');
  const conditions = guarantee?.querySelector('p')?.textContent || '';
  const refund = 'Se il risparmio stimato non arriva in bolletta, ti rimborsiamo Pro o Premium.';
  const mobileProtection = `<details class="mobile-plan-protection"><summary><strong>Se non risparmi, ti rimborsiamo il piano.</strong>${arrow}</summary><div class="mobile-plan-protection-card">${shield}<h4>Il tuo piano è protetto.</h4><p>${refund}</p><p>${conditions}</p></div></details>`;
  section.classList.add('has-pricing-revision');
  [...grid.querySelectorAll<HTMLElement>('.price-card')].forEach((card, index) => {
    card.dataset.plan = plans[index].name.toLowerCase();
  });
  const mobile = document.createElement('div');
  mobile.className = 'mobile-plans';
  const descriptions = [
    'Per iniziare a risparmiare, senza costi.',
    'Un esperto al tuo fianco e offerte dedicate alla tua azienda.',
    'Più protezione per la tua azienda e le tue forniture.',
  ];
  mobile.innerHTML = `<div class="mobile-plan-tabs" role="tablist" aria-label="Scegli un piano">${plans.map((plan, index) => `<button type="button" role="tab" data-plan="${plan.name.toLowerCase()}" id="plan-tab-${index}" aria-controls="plan-panel-${index}" aria-selected="${index === 1}" tabindex="${index === 1 ? 0 : -1}">${plan.name}</button>`).join('')}</div>${plans
    .map(
      (plan, index) =>
        `<div class="mobile-plan-panel" id="plan-panel-${index}" role="tabpanel" aria-labelledby="plan-tab-${index}" ${index === 1 ? '' : 'hidden'}><article class="mobile-plan-card ${index === 1 ? 'is-recommended' : ''}" data-plan="${plan.name.toLowerCase()}" ><div class="mobile-plan-heading"><h3>${plan.name}</h3>${index === 1 ? '<span>Più popolare</span>' : ''}</div><p class="mobile-plan-description">${descriptions[index]}</p><div class="mobile-plan-price">${index === 2 ? '<small>A partire da</small>' : ''}<strong>${plan.price}</strong>${index ? '<span>/mese</span>' : ''}</div><p class="mobile-plan-note">${index === 1 ? '348 € con addebito annuale' : index === 0 ? 'Sempre gratis. Nessun impegno.' : 'Una proposta sulle esigenze della tua azienda.'}</p>${index ? `${mobileProtection}<p class="mobile-plan-inherits">${plan.features[0]}</p>` : ''}<ul>${plan.features
          .slice(index ? 1 : 0)
          .map((feature) => `<li>${check}<span>${feature}</span></li>`)
          .join(
            '',
          )}</ul><a class="action mobile-plan-action" href="${desktopActions[index].href}"><span class="action-label">${plan.cta}</span></a></article></div>`,
    )
    .join('')}`;

  const protection = document.createElement('div');
  protection.className = 'mobile-guarantee plan-guarantee';
  protection.innerHTML = `${shield}<h3>Il tuo piano <br>è protetto.</h3><p>${refund}</p><details><summary>Come funziona il rimborso${arrow}</summary><p>${conditions}</p></details>`;
  grid.after(protection);
  const tabs = [...mobile.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...mobile.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  let selected = 1;
  const select = (index: number, focus = false) => {
    selected = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus({ preventScroll: true });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!direction && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      select(
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabs.length - 1
            : (index + direction + tabs.length) % tabs.length,
        true,
      );
    });
  });
  const update = () => {
    const active = document.activeElement as HTMLElement | null;
    const wasMobile = mobile.contains(active);
    const wasDesktop = grid.contains(active) || Boolean(guarantee?.contains(active));
    section.classList.toggle('has-mobile-plans', compact.matches);
    if (compact.matches) {
      grid.after(mobile);
      if (wasDesktop) tabs[selected].focus({ preventScroll: true });
    } else {
      mobile.remove();
      if (wasMobile) desktopActions[selected].focus({ preventScroll: true });
    }
  };
  compact.addEventListener('change', update);
  update();
}
