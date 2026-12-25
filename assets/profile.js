/* HYYWA – patient travel profile.
   Saved only in the visitor's own browser (localStorage), and only when they press Save.
   Nothing is sent to HYYWA or to any server from this page. "Send to HYYWA" opens WhatsApp
   with the text filled in, and the visitor decides whether to send it. */
(function () {
  const form = document.getElementById('profileForm');
  if (!form) return;
  const KEY = 'hyywa-profile';
  const hello = document.getElementById('pfHello'), firstHello = hello.textContent;
  const status = document.getElementById('pfStatus'), nameErr = document.getElementById('pfNameErr');
  const fields = ['name', 'from', 'pay', 'help', 'when', 'who'];
  const ticked = n => [...form.querySelectorAll('[name="' + n + '"]:checked')].map(i => i.value);
  const papers = [...form.querySelectorAll('[name="paper"]')];

  function read() {
    const d = { need: ticked('need'), paper: ticked('paper') };
    fields.forEach(f => d[f] = form.elements[f].value.trim());
    return d;
  }
  function count() {
    const n = papers.filter(p => p.checked).length;
    document.getElementById('pfCount').textContent = n + ' of ' + papers.length;
    document.getElementById('pfBar').style.width = (100 * n / papers.length) + '%';
  }
  function fill(d) {
    fields.forEach(f => { if (typeof d[f] === 'string') form.elements[f].value = d[f]; });
    ['need', 'paper'].forEach(n => form.querySelectorAll('[name="' + n + '"]').forEach(i => i.checked = Array.isArray(d[n]) && d[n].includes(i.value)));
    hello.textContent = d.name ? 'Welcome back, ' + d.name : firstHello;
    count();
  }
  function hasName() {
    const ok = !!form.elements.name.value.trim();
    nameErr.hidden = ok;
    form.elements.name.setAttribute('aria-invalid', String(!ok));
    if (!ok) form.elements.name.focus();
    return ok;
  }

  try { const saved = JSON.parse(localStorage.getItem(KEY)); if (saved) fill(saved); } catch (e) {}
  count();
  form.addEventListener('change', () => { count(); status.textContent = ''; });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!hasName()) return;
    try {
      const d = read();
      localStorage.setItem(KEY, JSON.stringify(d));
      hello.textContent = 'Welcome, ' + d.name;
      status.textContent = 'Saved on this device. HYYWA has not received it.';
    } catch (err) {
      status.textContent = 'This browser does not allow saving. You can still send your details on WhatsApp.';
    }
  });

  document.getElementById('pfDelete').addEventListener('click', () => {
    if (!window.confirm('Delete your profile from this device?')) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    form.reset(); hello.textContent = firstHello; nameErr.hidden = true; count();
    status.textContent = 'Your profile is deleted from this device.';
  });

  document.getElementById('pfSend').addEventListener('click', () => {
    if (!hasName()) return;
    const d = read();
    const gulf = ['Oman', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Saudi Arabia'];
    const office = d.from === 'Maldives' ? 'maldives' : gulf.includes(d.from) ? 'oman' : 'kochi';
    const rows = [['Name', d.name], ['Travelling from', d.from], ['Paying through', d.pay], ['Help needed with', d.help],
      ['Hope to travel', d.when], ['Family coming', d.who], ['Would help me', d.need.join(', ')], ['Papers ready', d.paper.join(', ')]];
    const text = ['Hello HYYWA, here is my travel profile.', ''].concat(rows.filter(r => r[1]).map(r => r[0] + ': ' + r[1])).join('\n');
    window.open(waLink(office, text), '_blank', 'noopener');
    status.textContent = 'WhatsApp opens with your details. They are sent only when you press send there.';
  });
})();
