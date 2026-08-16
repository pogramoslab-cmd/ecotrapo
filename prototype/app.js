(function () {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const guardKey = 'ecotrapo-validation-contact';
  const cooldown = 60 * 1000;

  function showStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle('is-error', Boolean(isError));
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      showStatus('Complete los cuatro campos y otorgue su consentimiento antes de enviar.', true);
      return;
    }

    const data = new FormData(form);
    if (String(data.get('website') || '').trim()) return;

    const fingerprint = [data.get('email'), data.get('phone'), data.get('message')].join('|').trim().toLowerCase();
    let previous = null;
    try { previous = JSON.parse(localStorage.getItem(guardKey) || 'null'); } catch (error) { previous = null; }
    if (previous && Date.now() - previous.time < cooldown && previous.fingerprint === fingerprint) {
      showStatus('Esta solicitud de validación ya se preparó recientemente. Espere antes de intentarlo nuevamente.', true);
      return;
    }

    try { localStorage.setItem(guardKey, JSON.stringify({ fingerprint: fingerprint, time: Date.now() })); } catch (error) { /* El almacenamiento es opcional. */ }
    showStatus('Respuesta del prototipo: su solicitud no se almacena ni se envía desde esta página estática. En el MVP de producción, este formulario se dirigirá al correo de Marcelo Prado para su seguimiento.');
    form.reset();
  });
}());
