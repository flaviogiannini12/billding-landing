/** Follow a passing finger or mouse with a tiny, spring-like change in perspective. */
export function initBusinessSculpture() {
  const sculpture = document.querySelector<HTMLElement>('.business-sculpture-tilt');
  if (!sculpture) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (number: number) => Math.max(-1, Math.min(1, number));
  const reset = () => {
    sculpture.classList.remove('is-tracking');
    sculpture.style.removeProperty('--sculpture-rx');
    sculpture.style.removeProperty('--sculpture-ry');
  };
  const follow = (clientX: number, clientY: number) => {
    if (reduced.matches) return;
    const rect = sculpture.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp(((clientX - rect.left) / rect.width) * 2 - 1);
    const y = clamp(((clientY - rect.top) / rect.height) * 2 - 1);
    sculpture.classList.add('is-tracking');
    sculpture.style.setProperty('--sculpture-rx', `${(-y * 3).toFixed(2)}deg`);
    sculpture.style.setProperty('--sculpture-ry', `${(x * 3).toFixed(2)}deg`);
  };
  sculpture.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'touch') follow(event.clientX, event.clientY);
  }, { passive: true });
  sculpture.addEventListener('pointerleave', reset);
  sculpture.addEventListener('pointercancel', reset);
  const followTouch = (event: TouchEvent) => {
    if (event.touches.length !== 1) return reset();
    const finger = event.touches[0];
    const rect = sculpture.getBoundingClientRect();
    if (finger.clientX < rect.left || finger.clientX > rect.right ||
        finger.clientY < rect.top || finger.clientY > rect.bottom) return reset();
    follow(finger.clientX, finger.clientY);
  };
  // Passive touch listeners never prevent native vertical page scrolling.
  sculpture.addEventListener('touchstart', followTouch, { passive: true });
  sculpture.addEventListener('touchmove', followTouch, { passive: true });
  sculpture.addEventListener('touchend', reset, { passive: true });
  sculpture.addEventListener('touchcancel', reset, { passive: true });
  reduced.addEventListener('change', reset);
  window.addEventListener('pagehide', reset);
}
