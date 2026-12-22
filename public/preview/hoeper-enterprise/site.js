{
  // Mobile menu
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Footer year
  for (const y of document.querySelectorAll('[data-year]')) y.textContent = String(new Date().getFullYear());

  // Before-and-after sliders
  for (const box of document.querySelectorAll('.ba')) {
    const input = box.querySelector('input[type=range]');
    const set = () => box.style.setProperty('--pos', input.value + '%');
    input.addEventListener('input', set);
    // Drag anywhere on the picture (helps on phones, where the handle is small)
    let dragging = false;
    const move = ev => {
      const r = box.getBoundingClientRect();
      input.value = String(Math.round(Math.min(100, Math.max(0, (ev.clientX - r.left) / r.width * 100))));
      set();
    };
    box.addEventListener('pointerdown', ev => { dragging = true; box.setPointerCapture(ev.pointerId); move(ev); });
    box.addEventListener('pointermove', ev => { if (dragging) move(ev); });
    box.addEventListener('pointerup', () => { dragging = false; });
    box.addEventListener('pointercancel', () => { dragging = false; });
    set();
  }

  // Quote form
  const form = document.getElementById('quote');
  if (form) {
    const msg = form.querySelector('.msg');
    const say = (text, kind) => { msg.textContent = text; msg.className = 'msg ' + kind; };
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const d = new FormData(form);
      const name = String(d.get('name') || '').trim();
      const phone = String(d.get('phone') || '').trim();
      const email = String(d.get('email') || '').trim();
      if (!name) { say('Please add your name.', 'err'); form.querySelector('#f-name').focus(); return; }
      if (!phone && !email) { say('Please add a phone number or an email so we can reach you.', 'err'); form.querySelector('#f-phone').focus(); return; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('That email address looks incomplete.', 'err'); form.querySelector('#f-email').focus(); return; }
      if (String(d.get('company_website') || '')) { say('Thanks, we got your request.', 'ok'); form.reset(); return; }
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        say('This is a preview, so the form isn\'t connected yet. On the live site, this request goes straight to ' + form.dataset.email + '.', 'ok');
        return;
      }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        const res = await fetch(endpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('Thanks, ' + name + '. We got your request and will get back to you soon.', 'ok');
      } catch (err) {
        say('Sorry, the form didn\'t go through. Please call us at ' + form.dataset.phone + '.', 'err');
      } finally { btn.disabled = false; }
    });
  }

  // Single-file preview: show one page at a time from the address hash
  if (document.body.hasAttribute('data-preview')) {
    const pages = [...document.querySelectorAll('.page')];
    const show = () => {
      const raw = location.hash.slice(1);
      const target = pages.find(p => p.dataset.page === raw) ? raw
        : (document.getElementById(raw) && document.getElementById(raw).closest('.page') ? document.getElementById(raw).closest('.page').dataset.page : 'home');
      for (const p of pages) p.hidden = p.dataset.page !== target;
      for (const a of document.querySelectorAll('[data-nav]')) {
        if (a.dataset.nav === target) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      }
      const anchor = raw && raw !== target ? document.getElementById(raw) : null;
      if (anchor) anchor.scrollIntoView(); else window.scrollTo(0, 0);
    };
    // Links like "#services#retaining-walls" become a page plus an anchor
    document.addEventListener('click', ev => {
      const a = ev.target.closest('a[href^="#"]');
      if (!a) return;
      const parts = a.getAttribute('href').split('#').filter(Boolean);
      if (parts.length === 2) { ev.preventDefault(); location.hash = parts[1]; }
    });
    window.addEventListener('hashchange', show);
    show();
  }
}
