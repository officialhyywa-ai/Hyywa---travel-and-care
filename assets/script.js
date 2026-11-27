{
  const MV = '9607360733', IN = '919207360733';
  const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
  if (burger) burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  /* Enquiry forms: build a WhatsApp message and offer a button to send it */
  document.querySelectorAll('form.enquiry').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const lines = ['Hello Hyywa, I would like to enquire.', 'Topic: ' + (f.dataset.topic || 'General')];
      f.querySelectorAll('[name]').forEach(el => {
        if (el.type === 'checkbox' || el.name === 'office' || !el.value.trim()) return;
        const lab = f.querySelector('label[for="' + el.id + '"]');
        lines.push((lab ? lab.textContent.replace('*', '').trim() : el.name) + ': ' + el.value.trim());
      });
      const office = f.querySelector('[name=office]');
      const num = office && office.value === 'kochi' ? IN : MV;
      const who = num === IN ? 'Abdul Samad in Kochi' : 'Mohamed Rashid in the Maldives';
      const url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(lines.join('\n'));
      let box = f.querySelector('.sent');
      if (!box) { box = document.createElement('div'); box.className = 'sent'; f.appendChild(box); }
      box.innerHTML = '<p><b>Your message is ready.</b> Tap below to open WhatsApp and send it to ' + who + '. Nothing is sent until you press send in WhatsApp.</p><a class="btn" target="_blank" rel="noopener" href="' + url + '">Send on WhatsApp</a>';
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  /* Single-file version: show one page at a time from the #hash */
  const pages = document.querySelectorAll('[data-page]');
  if (pages.length) {
    const show = () => {
      const id = (location.hash || '#home').slice(1);
      let hit = false;
      pages.forEach(p => { const on = p.dataset.page === id; p.hidden = !on; if (on) hit = true; });
      if (!hit) pages.forEach(p => p.hidden = p.dataset.page !== 'home');
      document.querySelectorAll('.nav a[data-l]').forEach(a => a.classList.toggle('on', a.dataset.l === (hit ? id : 'home')));
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', show); show();
  }
}
