const root = document.documentElement;
const $ = <T extends Element>(selector: string) => document.querySelector<T>(selector);

function switchTheme() {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Storage can be blocked. */ }
}
$('[data-theme-toggle]')?.addEventListener('click', switchTheme);

// Pointer glow on cards and the hero dot grid.
for (const el of document.querySelectorAll<HTMLElement>('.card, .hero')) {
  el.addEventListener('pointermove', (event) => {
    const box = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - box.left}px`);
    el.style.setProperty('--my', `${event.clientY - box.top}px`);
  });
}

// Portrait lens.
const portrait = $<HTMLElement>('.portrait');
const stage = $<HTMLElement>('.portrait .stage');
const reveal = $<HTMLButtonElement>('.portrait .toggle');
if (portrait && stage && reveal) {
  reveal.hidden = false;
  stage.addEventListener('pointermove', (event) => {
    const box = stage.getBoundingClientRect();
    portrait.style.setProperty('--x', `${(((event.clientX - box.left) / box.width) * 100).toFixed(1)}%`);
    portrait.style.setProperty('--y', `${(((event.clientY - box.top) / box.height) * 100).toFixed(1)}%`);
  });
  stage.addEventListener('pointerleave', () => { portrait.style.removeProperty('--x'); portrait.style.removeProperty('--y'); });
  reveal.addEventListener('click', () => {
    const open = portrait.toggleAttribute('data-open');
    reveal.textContent = open ? 'Show the characters' : 'Show the photo';
  });
}

// Heatmap: start at the most recent weeks and describe the day under the pointer.
const calendar = $<HTMLElement>('.heat .scroll');
if (calendar) calendar.scrollLeft = calendar.scrollWidth;
const readout = $<HTMLElement>('.readout');
const heat = $<SVGElement>('.heat svg');
if (readout && heat) {
  const idle = readout.textContent;
  heat.addEventListener('pointerover', (event) => {
    const { d, n } = (event.target as SVGElement).dataset;
    if (!d) return;
    const day = new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    readout.textContent = `${day}: ${n} ${n === '1' ? 'contribution' : 'contributions'}`;
  });
  heat.addEventListener('pointerleave', () => { readout.textContent = idle; });
}

// Copy buttons.
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy ?? ''); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select the text to copy'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
}

// Command palette.
const palette = $<HTMLDialogElement>('.palette')!;
const input = palette.querySelector('input')!;
const options = [...palette.querySelectorAll<HTMLElement>('[role=option]')];
const empty = palette.querySelector<HTMLElement>('.empty')!;
let active = 0;
const visible = () => options.filter((o) => !o.hidden);

function select(index: number) {
  const list = visible();
  active = list.length ? (index + list.length) % list.length : 0;
  options.forEach((o) => o.setAttribute('aria-selected', String(o === list[active])));
  if (list[active]) { input.setAttribute('aria-activedescendant', list[active].id); list[active].scrollIntoView({ block: 'nearest' }); }
  else input.removeAttribute('aria-activedescendant');
}
function filter() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  options.forEach((o) => { o.hidden = !words.every((w) => o.textContent!.toLowerCase().includes(w)); });
  empty.hidden = visible().length > 0;
  select(0);
}
function open() { input.value = ''; palette.showModal(); filter(); input.focus(); }
function run(option?: HTMLElement) {
  if (!option) return;
  palette.close();
  if (option.dataset.href === '#theme') switchTheme(); else location.href = option.dataset.href!;
}
const mac = /Mac|iPhone|iPad/.test(navigator.platform);
if (matchMedia('(hover: hover)').matches) $('[data-shortcut]')!.textContent = mac ? '⌘ K' : 'Ctrl K';
$('[data-palette]')?.addEventListener('click', open);
addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (palette.open) palette.close(); else open(); }
});
input.addEventListener('input', filter);
input.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') { event.preventDefault(); select(active + 1); }
  if (event.key === 'ArrowUp') { event.preventDefault(); select(active - 1); }
  if (event.key === 'Enter') { event.preventDefault(); run(visible()[active]); }
});
palette.addEventListener('click', (event) => {
  if (event.target === palette) palette.close(); else run((event.target as Element).closest<HTMLElement>('[role=option]') ?? undefined);
});
