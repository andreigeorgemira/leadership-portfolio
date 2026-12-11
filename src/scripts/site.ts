/**
 * Progressive enhancement for the portfolio page. Everything here is optional:
 * without JavaScript the page is fully readable and every element is visible.
 */
const REVEAL_ROOT_MARGIN = '0px 0px -10% 0px';
/** A chapter counts as "current" when it crosses this band in the upper-middle of the viewport. */
const ACTIVE_BAND_ROOT_MARGIN = '-40% 0px -55% 0px';

function revealOnScroll(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-observe]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: REVEAL_ROOT_MARGIN },
  );
  targets.forEach((target) => observer.observe(target));
}

function trackCurrentChapter(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-chapter-label]');
  const label = document.querySelector<HTMLElement>('[data-current-chapter]');
  const menuLinks = document.querySelectorAll<HTMLAnchorElement>('[data-menu-link]');
  if (!label || sections.length === 0 || !('IntersectionObserver' in window)) return;

  const setCurrent = (section: HTMLElement): void => {
    label.textContent = section.dataset.chapterLabel ?? '';
    menuLinks.forEach((link) => {
      const isCurrent = link.hash === `#${section.id}`;
      if (isCurrent) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const inBand = new Set<HTMLElement>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const section = entry.target as HTMLElement;
        if (entry.isIntersecting) inBand.add(section);
        else inBand.delete(section);
      }
      // At a boundary two sections can share the band: the later one in the document is the one being entered.
      const current = [...sections].filter((section) => inBand.has(section)).at(-1);
      if (current) setCurrent(current);
    },
    { rootMargin: ACTIVE_BAND_ROOT_MARGIN },
  );
  sections.forEach((section) => observer.observe(section));
}

function scrollProgress(): void {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  if (!bar) return;
  let scheduled = false;
  const update = (): void => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    scheduled = false;
  };
  const schedule = (): void => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  new ResizeObserver(schedule).observe(document.body);
  update();
}

/** Closes a modal dialog when its backdrop, a link or a [data-close] control is clicked. */
function closeOnDismiss(dialog: HTMLDialogElement): void {
  dialog.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target === dialog || target.closest('a, [data-close]')) dialog.close();
  });
}

function chapterMenu(): void {
  const menu = document.querySelector<HTMLDialogElement>('#chapter-menu');
  if (!menu) return;
  document.querySelectorAll<HTMLButtonElement>('[data-open-menu]').forEach((button) => {
    button.addEventListener('click', () => menu.showModal());
  });
  closeOnDismiss(menu);
  menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.hash.slice(1));
      // Runs after the dialog has closed and handed focus back to its opener.
      requestAnimationFrame(() => target?.focus({ preventScroll: true }));
    });
  });
}

function evidenceLightbox(): void {
  const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
  const image = lightbox?.querySelector<HTMLImageElement>('img');
  const caption = lightbox?.querySelector<HTMLElement>('[data-lightbox-caption]');
  if (!lightbox || !image || !caption) return;

  document.querySelectorAll<HTMLAnchorElement>('[data-lightbox-src]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      image.src = link.dataset.lightboxSrc ?? link.href;
      image.alt = link.dataset.lightboxAlt ?? '';
      caption.textContent = link.dataset.lightboxCaption ?? '';
      lightbox.showModal();
    });
  });
  lightbox.addEventListener('close', () => image.removeAttribute('src'));
  closeOnDismiss(lightbox);
}

function revealAllForPrint(): void {
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('[data-observe]').forEach((target) => target.classList.add('in-view'));
  });
}

revealOnScroll();
revealAllForPrint();
trackCurrentChapter();
scrollProgress();
chapterMenu();
evidenceLightbox();
