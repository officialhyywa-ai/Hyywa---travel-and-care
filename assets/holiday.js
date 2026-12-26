/* HYYWA – Kerala holidays: plan around treatment.
   Nothing is saved. The message opens in WhatsApp and is sent only by the visitor. */
(function () {
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showTab(a.dataset.open); history.replaceState(null, '', '#' + a.dataset.open); document.querySelector('.tabs').scrollIntoView({ block: 'start', behavior: 'smooth' }); }));
  const form = document.getElementById('hlForm');
  if (!form) return;
  const get = id => document.getElementById(id), from = get('hlFrom'), a = get('hlIn'), b = get('hlOut'), err = get('hlErr');
  const now = new Date(), iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  a.min = b.min = iso(now);
  const office = () => from.value === 'The Maldives' ? 'maldives' : from.value === 'Another country' ? 'kochi' : 'oman';
  const names = { maldives: 'Maldives', oman: 'Oman', kochi: 'Kochi' };
  const nice = v => new Date(v + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const wrong = () => a.value && b.value && b.value <= a.value;
  from.addEventListener('change', () => { get('hlTo').textContent = 'Opens WhatsApp to our ' + names[office()] + ' office. Nothing is sent until you press send.'; });
  a.addEventListener('change', () => { b.min = a.value || iso(now); });
  [a, b].forEach(x => x.addEventListener('change', () => { err.hidden = !wrong(); b.toggleAttribute('aria-invalid', false); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (wrong()) { err.hidden = false; b.setAttribute('aria-invalid', 'true'); b.focus(); return; }
    const picked = n => [...form.querySelectorAll('[name="' + n + '"]:checked')].map(x => x.value).join(', ');
    const lines = ['Hello HYYWA, please help us plan a Kerala holiday around treatment.', 'From: ' + from.value, 'Hospital city: ' + get('hlCity').value, 'Holiday: ' + get('hlWhen').value,
      'Arrival: ' + (a.value ? nice(a.value) : 'Not decided'), 'Flight home: ' + (b.value ? nice(b.value) : 'Not decided'), 'Days for the holiday: ' + get('hlDays').value,
      'Travellers: ' + get('hlAdults').value + ' adults, ' + get('hlKids').value + ' children'];
    if (picked('hlPlace')) lines.push('Places: ' + picked('hlPlace'));
    if (picked('hlNeed')) lines.push('Needs: ' + picked('hlNeed'));
    if (get('hlName').value.trim()) lines.push('Name: ' + get('hlName').value.trim());
    window.open(waLink(office(), lines.join('\n')), '_blank', 'noopener');
  });
})();
