/* HYYWA – extra features: dropdowns, filters, checklist, clocks, trip planner, enquiry forms */
(function () {
  const NUM = { maldives: '9607360733', kochi: '919292360733', oman: '96894892023', bangalore: '919061972768' };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  // Top menu: opens on click, closes with Escape or a click elsewhere
  const page = document.body.dataset.page;
  const menus = [...document.querySelectorAll('.has-menu')];
  const setMenu = (li, open) => { li.classList.toggle('open', open); li.querySelector('.menu-tab').setAttribute('aria-expanded', open); };
  menus.forEach(li => {
    if (li.querySelector('[data-nav="' + page + '"]')) li.classList.add('current');
    li.querySelector('.menu-tab').addEventListener('click', e => { e.stopPropagation(); const o = !li.classList.contains('open'); menus.forEach(x => setMenu(x, x === li && o)); });
  });
  document.addEventListener('click', () => menus.forEach(x => setMenu(x, false)));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const li = menus.find(x => x.classList.contains('open')); if (li) { setMenu(li, false); li.querySelector('.menu-tab').focus(); }
    if (document.body.classList.contains('menu-open')) { const b = document.getElementById('menuBtn'); b.click(); b.focus(); }
  });
  document.querySelectorAll('#mobileMenu details').forEach(d => { if (d.querySelector('[data-nav="' + page + '"]')) d.open = true; });

  // Holiday video: starts after the page has loaded, on larger screens only
  const vid = document.querySelector('.hero-video video');
  if (vid && innerWidth >= 1000 && !matchMedia('(prefers-reduced-motion: reduce)').matches && !(navigator.connection && navigator.connection.saveData)) addEventListener('load', () => vid.play().catch(() => {}));
  // Filters (hospitals by city)
  document.querySelectorAll('.filters').forEach(bar => bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    bar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f;
    if (bar.dataset.filter === 'hosp') document.querySelectorAll('#hosp [data-city]').forEach(c => c.hidden = f !== 'all' && c.dataset.city !== f);
  }));

  // When-to-go: outline this month
  const m = new Date().getMonth();
  document.querySelectorAll('.when [data-m="' + m + '"]').forEach(c => c.classList.add('now'));

  // Preparation checklist (saved on this device)
  const list = document.getElementById('checklist');
  if (list) {
    const boxes = [...list.querySelectorAll('input')];
    const saved = store.get('hyywa-check', []);
    const paint = () => { const n = boxes.filter(b => b.checked).length; document.getElementById('chk-count').textContent = n + ' of ' + boxes.length + ' ready'; document.getElementById('chk-bar').style.width = (100 * n / boxes.length) + '%'; };
    boxes.forEach(b => { b.checked = saved.includes(+b.dataset.i); b.addEventListener('change', () => { store.set('hyywa-check', boxes.filter(x => x.checked).map(x => +x.dataset.i)); paint(); }); });
    document.getElementById('chk-reset').addEventListener('click', () => { boxes.forEach(b => b.checked = false); store.set('hyywa-check', []); paint(); });
    paint();
  }

  // Office clocks
  const clocks = document.querySelectorAll('[data-tz]');
  const tick = () => clocks.forEach(c => { try { c.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: c.dataset.tz, hour: 'numeric', minute: '2-digit', hour12: true }); } catch (e) {} });
  if (clocks.length) { tick(); setInterval(tick, 30000); }

  // New enquiry forms (Partners, Academy, Reviews) -> WhatsApp
  document.querySelectorAll('form.hy-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const lines = ['Hello Hyywa, ' + (f.dataset.topic === 'Review' ? 'I would like to share my experience.' : 'I have an enquiry about ' + f.dataset.topic + '.')];
    f.querySelectorAll('[name]').forEach(el => { if (el.value.trim()) lines.push(el.name + ': ' + el.value.trim()); });
    window.open('https://wa.me/' + NUM[f.dataset.office || 'maldives'] + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  }));

  // Trip planner
  const form = document.getElementById('planner');
  if (!form) return;
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const BT = { 'mv-resort': '222210000112', 'mv-local': '222210000112', kerala: '222110000122', ayurveda: '111112221111', north: '221000000222', kashmir: '001222112210', gulf: '222100000122', asia: '221100000022' };
  const INDIA = ['kerala', 'ayurveda', 'medical', 'north', 'kashmir'];
  const sel = document.getElementById('pl-month'), now = new Date();
  sel.innerHTML = '<option value="">Not decided</option>' + Array.from({ length: 13 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() + i, 1); return '<option value="' + d.getMonth() + '">' + MON[d.getMonth()] + ' ' + d.getFullYear() + '</option>'; }).join('');
  const count = { adults: 2, kids: 0 };
  form.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const k = b.dataset.c; count[k] = Math.max(k === 'adults' ? 1 : 0, Math.min(20, count[k] + +b.dataset.d));
    document.getElementById(k).textContent = count[k]; update();
  });
  const picked = n => [...form.querySelectorAll('[name="' + n + '"]:checked')];
  const label = i => i.nextElementSibling.textContent;
  function update() {
    const dests = picked('dest'), type = (picked('type')[0] || {}).value, style = (picked('style')[0] || {}).value;
    const extras = picked('extra').map(x => x.value), nights = document.getElementById('pl-nights').value;
    document.getElementById('pl-nights-out').textContent = nights;
    const month = sel.value === '' ? 'Not decided' : sel.options[sel.selectedIndex].text;
    const who = count.adults + (count.adults === 1 ? ' adult' : ' adults') + (count.kids ? ', ' + count.kids + (count.kids === 1 ? ' child' : ' children') : '');
    let hint = '';
    if (sel.value !== '' && dests.length) {
      const mi = +sel.value, words = { 2: 'a great time', 1: 'a good time', 0: 'rainy season or very hot' };
      hint = dests.filter(d => BT[d.value]).map(d => label(d) + ': ' + words[BT[d.value][mi]]).join(' · ');
      if (hint) hint = MON[mi] + ' weather guide. ' + hint + '.';
    }
    document.getElementById('pl-weather').textContent = hint;
    const rows = [['Where', dests.map(label).join(', ') || 'Not chosen yet'], ['Trip', type], ['Travellers', who], ['When', month], ['Length', nights + ' nights'], ['Stay', style]];
    if (extras.length) rows.push(['Extras', extras.join(', ')]);
    const dl = document.getElementById('pl-sum'); dl.textContent = '';
    rows.forEach(([a, b]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = a; dd.textContent = b; dl.append(dt, dd); });
    const india = dests.length && dests.every(d => INDIA.includes(d.value));
    document.getElementById('pl-to').textContent = 'Goes to ' + (india ? 'our Kochi office' : 'our Maldives office');
    const msg = ['Hello Hyywa, I would like to plan a trip.'].concat(rows.map(r => r[0] + ': ' + r[1]));
    [['Name', 'pl-name'], ['Phone', 'pl-phone'], ['Notes', 'pl-notes']].forEach(([k, id]) => { const v = document.getElementById(id).value.trim(); if (v) msg.push(k + ': ' + v); });
    document.getElementById('pl-send').href = 'https://wa.me/' + (india ? NUM.kochi : NUM.maldives) + '?text=' + encodeURIComponent(msg.join('\n'));
  }
  form.addEventListener('input', update); form.addEventListener('change', update); update();
})();
