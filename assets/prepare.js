/* HYYWA – Prepare for treatment: papers guide, visa check and request form.
   Nothing is saved. The request opens in WhatsApp and is sent only by the visitor. */
(function () {
  const cards = [...document.querySelectorAll('.pr-card')], picks = [...document.querySelectorAll('[data-pr]')];
  if (!cards.length) return;
  const treat = document.getElementById('prTreat');
  function show(id, sync) {
    const card = cards.find(c => c.id === id);
    if (!card) return;
    cards.forEach(c => { c.hidden = c !== card; });
    picks.forEach(p => p.setAttribute('aria-pressed', String(p.dataset.pr === id)));
    if (sync) treat.value = card.dataset.name;
  }
  picks.forEach(p => p.addEventListener('click', () => { show(p.dataset.pr, true); history.replaceState(null, '', '#' + p.dataset.pr); }));
  function fromLink() {
    const id = location.hash.slice(1);
    if (!cards.some(c => c.id === id)) return false;
    show(id, true);
    setTimeout(() => document.getElementById('papers').scrollIntoView({ block: 'start' }), 60);
    return true;
  }
  if (!fromLink()) show('heart', false);
  addEventListener('hashchange', fromLink);

  const pass = document.getElementById('prPass'), answers = [...document.querySelectorAll('.pr-answer')];
  const visa = () => answers.forEach(a => { a.hidden = a.dataset.for !== pass.value; });
  pass.addEventListener('change', visa); visa();

  const form = document.getElementById('prForm'), from = document.getElementById('prFrom'), city = document.getElementById('prCity');
  const names = { maldives: 'Maldives', oman: 'Oman', kochi: 'Kochi' };
  const office = () => from.selectedOptions[0].dataset.office;
  const label = () => { document.getElementById('prBtn').textContent = 'Send to the ' + names[office()] + ' office'; };
  from.addEventListener('change', label); label();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const place = from.value === 'Another country' ? 'another country' : from.value.replace(/^The /, 'the ').replace(/^United/, 'the United');
    const need = [...form.querySelectorAll('.pr-need input:checked')].map(i => '- ' + i.value);
    const lines = ['Hello HYYWA, I am travelling from ' + place + '.', 'Treatment: ' + (treat.value || 'not sure yet'), 'Preferred city: ' + (city.value || 'any city')];
    if (need.length) lines.push('I would like:', ...need);
    lines.push('I will send my reports in this chat.');
    window.open(waLink(office(), lines.join('\n')), '_blank', 'noopener');
  });
})();