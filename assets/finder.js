/* HYYWA – Hospital finder: filter by city and treatment, choose up to three, ask on WhatsApp.
   Nothing is saved. The message is sent only by the visitor. */
(function () {
  const get = id => document.getElementById(id), city = get('hfCity'), need = get('hfNeed'), pay = get('hfPay'), count = get('hfCount'), bar = get('hfBar'), ask = get('hfAsk'), chosen = get('hfChosen');
  if (!city) return;
  const cards = [...document.querySelectorAll('.hf-card')], groups = [...document.querySelectorAll('.hf-group')], boxes = [...document.querySelectorAll('.hf-card input')];
  const q = new URLSearchParams(location.search);
  [[city, 'city'], [need, 'need'], [pay, 'pay']].forEach(([s, k]) => { if (q.get(k) && [...s.options].some(o => o.value === q.get(k))) s.value = q.get(k); });
  function filter() {
    let shown = 0;
    cards.forEach(c => { const ok = (!city.value || c.dataset.city === city.value) && (!need.value || c.dataset.need.split(' ').includes(need.value)) && (!pay.value || c.dataset.pay === pay.value); c.hidden = !ok; if (ok) shown++; });
    groups.forEach(g => { g.hidden = !g.querySelector('.hf-card:not([hidden])'); });
    count.textContent = shown ? shown + (shown === 1 ? ' hospital' : ' hospitals') : 'No hospital here matches all your choices. Try another city, or ask us.';
  }
  function choose() {
    const on = boxes.filter(b => b.checked);
    boxes.forEach(b => { b.disabled = on.length >= 3 && !b.checked; });
    bar.hidden = !on.length;
    document.body.classList.toggle('hf-open', !!on.length);
    chosen.textContent = on.map(b => b.value).join(', ');
    const what = need.value ? ' for ' + need.options[need.selectedIndex].text.toLowerCase() : '';
    ask.href = waLink('kochi', 'Hello HYYWA, please help me compare these hospitals' + what + ': ' + on.map(b => b.value).join(', ') + (pay.value ? '. I am using Aasandha' : '') + '. I will send my reports.');
  }
  [city, need, pay].forEach(s => s.addEventListener('change', () => { filter(); choose(); }));
  boxes.forEach(b => b.addEventListener('change', choose));
  get('hfClear').addEventListener('click', () => { boxes.forEach(b => { b.checked = false; }); choose(); city.focus(); });
  /* On phones each card shows the main facts first; the button opens the rest. */
  cards.forEach(c => {
    const rest = [...c.querySelectorAll('dl div')].filter(d => !['Treatments', 'From airport'].includes(d.querySelector('dt').textContent.trim()));
    if (!rest.length) return;
    rest.forEach(d => d.classList.add('x'));
    const b = document.createElement('button'), name = c.querySelector('h3').textContent;
    b.type = 'button'; b.className = 'hf-extra'; b.textContent = 'More details'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'More details about ' + name);
    b.addEventListener('click', () => { const on = c.classList.toggle('open'); b.textContent = on ? 'Fewer details' : 'More details'; b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', b.textContent + ' about ' + name); });
    c.querySelector('dl').after(b);
  });
  filter(); choose();
})();
