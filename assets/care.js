/* HYYWA – quick enquiry on the homepage.
   Builds a WhatsApp message for the nearest office. Nothing is saved or sent by itself. */
(function () {
  const from = document.getElementById('qaFrom'), help = document.getElementById('qaHelp'), send = document.getElementById('qaSend');
  if (!send) return;
  const names = { maldives: 'Maldives', oman: 'Oman', kochi: 'Kochi' };
  function update() {
    const office = from.selectedOptions[0].dataset.office;
    const place = from.value === 'Another country' ? 'another country' : from.value.replace(/^The /, 'the ').replace(/^United/, 'the United');
    const need = help.selectedIndex === 0 ? 'I am not sure yet which treatment I need.' : 'I need help with: ' + help.value + '.';
    send.dataset.office = office;
    send.dataset.msg = 'Hello HYYWA, I am travelling from ' + place + '. ' + need;
    send.href = waLink(office, send.dataset.msg);
    send.querySelector('span').textContent = 'Ask the ' + names[office] + ' office';
  }
  from.addEventListener('change', update);
  help.addEventListener('change', update);
  update();
})();
