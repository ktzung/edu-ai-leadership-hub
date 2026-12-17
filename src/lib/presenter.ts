import { fold } from './normalize';

export function initPresenter() {
  const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const root = get('deck-root');
  const panel = root.closest<HTMLElement>('[data-trainer-content]')!;
  const stage = get('slide-stage');
  const canvas = get('canvas');
  const picture = get<HTMLImageElement>('slide-picture');
  const reader = get('reader');
  const notes = get('notes-drawer');
  const menu = get<HTMLDialogElement>('overview-modal');
  const search = get<HTMLInputElement>('find-slide');
  const jump = get<HTMLSelectElement>('sl-jump');
  const rail = get('slide-rail');
  const slides = Array.from(reader.querySelectorAll<HTMLElement>('[data-slide-idx]'));
  const entries = Array.from(menu.querySelectorAll<HTMLButtonElement>('[data-jump]'));
  const index = slides.map(el => fold(Array.from(el.querySelectorAll('small,h1,p,b,strong,th,td'))
    .map(part => part.textContent).join(' ')));
  const portrait = matchMedia('(orientation: portrait)');
  let current = 0;
  let reading = portrait.matches;
  let presenting = false;
  let idleTimer = 0;
  const pressed = (id: string, value: boolean) => get(id).setAttribute('aria-pressed', String(value));
  const pad = (n: number) => String(n).padStart(2, '0');

  function setZoom(zoom: boolean, x = 0.5, y = 0.5) {
    canvas.classList.toggle('zoomed', zoom);
    pressed('btn-zoom', zoom);
    get('btn-zoom').title = zoom ? 'Thu nhỏ (Z)' : 'Phóng to (Z)';
    canvas.scrollLeft = zoom ? x * canvas.scrollWidth - canvas.clientWidth / 2 : 0;
    canvas.scrollTop = zoom ? y * canvas.scrollHeight - canvas.clientHeight / 2 : 0;
  }

  function displayMode() {
    const showText = reading && !presenting;
    setZoom(false);
    reader.hidden = !showText;
    canvas.hidden = showText && !portrait.matches;
    pressed('btn-read', showText);
    get<HTMLButtonElement>('btn-zoom').disabled = canvas.hidden;
  }

  function revealThumb() {
    const thumb = rail.children[current] as HTMLElement;
    if (!thumb || panel.hidden || presenting || rail.hidden) return;
    const bounds = rail.getBoundingClientRect();
    const rect = thumb.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      rail.scrollTop += rect.top - bounds.top - (bounds.height - rect.height) / 2;
    }
  }

  function show(n: number) {
    current = Math.max(0, Math.min(slides.length - 1, n));
    const slide = slides[current];
    const title = slide.querySelector('h1')!.textContent!;
    const label = pad(current + 1) + ' / ' + pad(slides.length);
    slides.forEach((item, i) => {
      item.hidden = i !== current;
      for (const btn of [entries[i], rail.children[i]]) {
        if (i === current) btn.setAttribute('aria-current', 'step');
        else btn.removeAttribute('aria-current');
      }
    });
    jump.value = String(current);
    picture.alt = title;
    if (picture.getAttribute('src') !== slide.dataset.src) {
      picture.classList.remove('arrive');
      picture.src = slide.dataset.src!;
    }
    reader.scrollTop = notes.scrollTop = 0;
    setZoom(false);
    for (const id of ['sl-counter', 'show-counter']) get(id).textContent = label;
    get('announcement').textContent = 'Slide ' + label + '. ' + title;
    get('notes-text').textContent = slide.dataset.slideNote || 'Slide này không có ghi chú trong PowerPoint.';
    get('deck-progress-fill').style.transform = 'scaleX(' + (current + 1) / slides.length + ')';
    root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button => {
      const next = current + Number(button.dataset.step);
      button.disabled = next < 0 || next >= slides.length;
    });
    if (panel.hidden) return;
    revealThumb();
    if (location.hash !== '#slide-' + (current + 1)) history.replaceState(null, '', '#slide-' + (current + 1));
    for (const neighbor of [slides[current + 1], slides[current - 1]]) {
      if (neighbor) new Image().src = neighbor.dataset.src!;
    }
  }

  function fromHash() {
    const match = /^#slide-(\d+)$/.exec(location.hash);
    show(match ? Number(match[1]) - 1 : 0);
  }
  function setNotes(open: boolean) {
    notes.hidden = !open;
    pressed('btn-note', open);
  }
  function wake() {
    root.classList.remove('idle');
    clearTimeout(idleTimer);
    if (presenting) idleTimer = window.setTimeout(() => root.classList.add('idle'), 1800);
  }
  function presentation(active: boolean) {
    presenting = active;
    root.classList.toggle('presenting', active);
    pressed('btn-fs', active);
    displayMode();
    if (active) {
      setNotes(false);
      stage.focus({ preventScroll: true });
      // Keep the distraction-free layout when the browser has no native fullscreen.
      root.requestFullscreen?.().catch(() => {});
    } else {
      if (document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
      revealThumb();
      if (!panel.hidden) get('btn-fs').focus({ preventScroll: true });
    }
    wake();
  }

  function filter() {
    const q = fold(search.value);
    let count = 0;
    entries.forEach((el, i) => {
      el.hidden = /^\d+$/.test(q) && Number(q) <= slides.length ? i + 1 !== Number(q) : !index[i].includes(q);
      if (!el.hidden) count++;
    });
    get('empty-search').hidden = count !== 0;
    menu.scrollTop = 0;
  }
  function overview() {
    if (menu.open) return menu.close();
    search.value = '';
    filter();
    menu.showModal();
    search.focus();
    entries[current].scrollIntoView({ block: 'center' });
  }
  search.oninput = filter;
  search.onkeydown = e => {
    if (e.key === 'Enter') entries.find(b => !b.hidden)?.click();
  };
  get('btn-grid').onclick = overview;
  get('btn-grid-close').onclick = () => menu.close();
  get('btn-rail').onclick = () => {
    rail.hidden = !rail.hidden;
    pressed('btn-rail', !rail.hidden);
    revealThumb();
  };
  get('btn-note').onclick = () => setNotes(notes.hidden);
  get('close-notes').onclick = () => { setNotes(false); get('btn-note').focus(); };
  get('btn-read').onclick = () => { reading = !reading; displayMode(); };
  get('btn-zoom').onclick = () => setZoom(!canvas.classList.contains('zoomed'));
  get('btn-fs').onclick = () => presentation(true);
  get('end-show').onclick = () => presentation(false);
  jump.onchange = () => { show(Number(jump.value)); stage.focus(); };
  root.querySelectorAll<HTMLElement>('[data-step]').forEach(btn => {
    btn.onclick = () => { show(current + Number(btn.dataset.step)); if (presenting) stage.focus(); };
  });
  root.querySelectorAll<HTMLElement>('[data-jump]').forEach(btn => {
    btn.onclick = () => { menu.close(); show(Number(btn.dataset.jump)); stage.focus(); };
  });
  document.addEventListener('fullscreenchange', () => {
    if (presenting && !document.fullscreenElement) presentation(false);
  });
  root.onpointermove = () => { if (presenting) wake(); };
  portrait.onchange = () => { reading = portrait.matches; displayMode(); revealThumb(); };
  window.addEventListener('hashchange', fromHash);
  new MutationObserver(() => {
    if (!panel.hidden) fromHash();
    else {
      menu.close();
      setNotes(false);
      if (presenting) presentation(false);
    }
  }).observe(panel, { attributes:true, attributeFilter:['hidden'] });

  let touch: { x:number; y:number } | undefined;
  let swiped = false;
  canvas.addEventListener('touchstart', e => {
    swiped = false;
    touch = e.touches.length === 1 && !canvas.classList.contains('zoomed')
      ? { x:e.touches[0].clientX, y:e.touches[0].clientY } : undefined;
  }, { passive:true });
  canvas.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    touch = undefined;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      show(current + (dx < 0 ? 1 : -1));
      swiped = true;
    }
  });
  picture.onpointerdown = () => { swiped = false; };
  picture.onclick = e => {
    if (swiped) return;
    if (presenting) {
      if (root.classList.contains('idle') && matchMedia('(pointer:coarse)').matches) return wake();
      show(current + (e.clientX < innerWidth * 0.28 ? -1 : 1));
      wake();
    } else {
      const rect = picture.getBoundingClientRect();
      setZoom(!canvas.classList.contains('zoomed'), (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    }
  };
  picture.onload = () => picture.classList.add('arrive');
  picture.onerror = () => {
    if (presenting) presentation(false);
    reading = true;
    displayMode();
    canvas.hidden = true;
    get('announcement').textContent = 'Không tải được ảnh. Đang hiển thị bản chữ.';
  };
  document.addEventListener('keydown', e => {
    const target = e.target as HTMLElement;
    if (e.defaultPrevented || panel.hidden || e.metaKey || e.ctrlKey || e.altKey || target.isContentEditable) return;
    if (menu.open) {
      if (e.key === 'Escape' || (e.key.toLowerCase() === 'g' && target !== search)) { e.preventDefault(); menu.close(); }
      return;
    }
    if (target.matches('input,textarea,select') || (e.key === ' ' && target.closest('button,a'))) return;
    switch (e.key.toLowerCase()) {
      case 'arrowright': case 'pagedown': case ' ': show(current + (e.shiftKey ? -1 : 1)); break;
      case 'arrowleft': case 'pageup': show(current - 1); break;
      case 'home': show(0); break;
      case 'end': show(slides.length - 1); break;
      case 'f': if (!e.repeat) presentation(!presenting); break;
      case 'g': overview(); break;
      case 'n': if (!presenting) setNotes(notes.hidden); break;
      case 'z': if (!presenting) get('btn-zoom').click(); break;
      case 'r': if (!presenting) get('btn-read').click(); break;
      case 'escape':
        if (presenting) presentation(false);
        else if (canvas.classList.contains('zoomed')) setZoom(false);
        else setNotes(false);
        break;
      default: return;
    }
    e.preventDefault();
  });
  displayMode();
  fromHash();
}
