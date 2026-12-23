// The File / Edit / View / Go / Help menus on every window. The layout passes in what a window can do.
export type WinActions = { minimize: (w: HTMLElement) => void; toggleMax: (w: HTMLElement) => void; close: (w: HTMLElement) => void };
type Item = { label: string; href?: string; run?: () => void } | null; // null draws a separator

const REPO = 'https://github.com/ajuroshan/ajuroshan.me';

export function initMenus(desk: HTMLElement, act: WinActions) {
  let pop: HTMLElement | null = null;
  let from: HTMLButtonElement | null = null;

  const shut = (refocus = false) => {
    pop?.remove(); pop = null;
    from?.setAttribute('aria-expanded', 'false');
    if (refocus) from?.focus();
    from = null;
  };

  const itemsFor = (name: string, w: HTMLElement): Item[] => {
    const url = new URL(w.dataset.docUrl || location.pathname, location.origin).href;
    switch (name) {
      case 'File': return [{ label: 'Close', run: () => act.close(w) }];
      case 'Edit': return [{ label: 'Copy link', run: () => { navigator.clipboard?.writeText(url).catch(() => {}); } }];
      case 'View': return [
        { label: w.classList.contains('max') ? 'Restore' : 'Maximize', run: () => act.toggleMax(w) },
        { label: 'Minimize', run: () => act.minimize(w) },
      ];
      case 'Go': return [
        { label: 'Welcome', href: '/#welcome' }, { label: 'My Work', href: '/projects/' }, { label: 'Notes', href: '/blog/' },
        { label: 'GitHub Activity', href: '/activity/' },
      ];
      case 'Help': return [
        { label: 'How this site is built', href: '/blog/how-this-site-is-built/' }, { label: 'Source code', href: REPO },
        null, { label: 'Latest release', href: `${REPO}/releases/latest` },
      ];
      default: return [];
    }
  };

  const show = (b: HTMLButtonElement) => {
    shut();
    const w = b.closest<HTMLElement>('[data-win]')!;
    from = b;
    b.setAttribute('aria-expanded', 'true');
    pop = document.createElement('div');
    pop.className = 'ctx';
    pop.setAttribute('role', 'menu');
    pop.setAttribute('aria-label', b.dataset.menu!);
    for (const it of itemsFor(b.dataset.menu!, w)) {
      if (!it) { pop.appendChild(document.createElement('hr')); continue; }
      const el = document.createElement(it.href ? 'a' : 'button');
      if (el instanceof HTMLAnchorElement) el.href = it.href!; else (el as HTMLButtonElement).type = 'button';
      el.setAttribute('role', 'menuitem');
      el.textContent = it.label;
      el.addEventListener('click', () => { const run = it.run; setTimeout(() => { shut(!!run); run?.(); }); });
      pop.appendChild(el);
    }
    document.body.appendChild(pop);
    const r = b.getBoundingClientRect();
    pop.style.left = `${Math.max(0, Math.min(r.left, innerWidth - pop.offsetWidth - 4))}px`;
    pop.style.top = `${Math.max(0, Math.min(r.bottom, innerHeight - pop.offsetHeight - 34))}px`;
    pop.querySelector<HTMLElement>('[role=menuitem]')?.focus({ preventScroll: true });
  };

  desk.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-menu]');
    if (b) (from === b ? shut(true) : show(b));
  });
  // with one menu open, moving along the bar opens the next, as it always did
  desk.addEventListener('pointerover', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-menu]');
    if (b && from && b !== from && b.parentElement === from.parentElement) show(b);
  });
  document.addEventListener('pointerdown', (e) => {
    const t = e.target as Element;
    if (pop && !pop.contains(t) && !t.closest('[data-menu]')) shut();
  });
  // capture, so Escape closes the menu and not also the window behind it
  document.addEventListener('keydown', (e) => {
    if (!pop || !from) return;
    if (e.key === 'Escape') { shut(true); e.stopPropagation(); return; }
    if (e.key === 'Tab') { shut(true); return; }
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const across = e.key === 'ArrowRight' || e.key === 'ArrowLeft';
    const list = [...(across ? from.parentElement! : pop).querySelectorAll<HTMLElement>(across ? '[data-menu]' : '[role=menuitem]')];
    const cur = list.indexOf(across ? from : (document.activeElement as HTMLElement));
    const next = list[(cur + step + list.length) % list.length];
    if (across) show(next as HTMLButtonElement); else next.focus();
  }, true);
  addEventListener('resize', () => shut());
  addEventListener('scroll', () => shut(), { passive: true });
}
