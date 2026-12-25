/* HYYWA – For hospitals: first meeting request.
   Nothing is saved. The message opens in WhatsApp and is sent only by the visitor. */
(function () {
  const form = document.getElementById('hpForm');
  if (!form) return;
  const get = id => document.getElementById(id), name = get('hpName'), err = get('hpErr');
  name.addEventListener('input', () => { err.hidden = true; name.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!name.value.trim()) { err.hidden = false; name.setAttribute('aria-invalid', 'true'); name.focus(); return; }
    const lines = ['Hello HYYWA, we would like to arrange a first meeting.', 'Hospital: ' + name.value.trim(), 'City: ' + get('hpCity').value];
    if (get('hpWho').value.trim()) lines.push('Name and role: ' + get('hpWho').value.trim());
    lines.push('How to meet: ' + get('hpHow').value);
    window.open(waLink('kochi', lines.join('\n')), '_blank', 'noopener');
  });
})();
