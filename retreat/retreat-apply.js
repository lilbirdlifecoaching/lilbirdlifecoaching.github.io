(function () {
  'use strict';

  var WORKER_URL = 'https://worker-solo.cwwq46sn7m.workers.dev/retreat-application';
  var form = document.getElementById('retreat-form');
  if (!form) return;

  var submitBtn = document.getElementById('retreat-submit');
  var errEl = document.getElementById('retreat-error');
  var thanksEl = document.getElementById('retreat-thanks');

  function checkedValues(name) {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="' + name + '"]:checked')).map(function (el) {
      return el.value;
    });
  }

  function showError(msg) {
    if (!errEl) return;
    errEl.hidden = !msg;
    errEl.textContent = msg || '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showError('');

    var name = (document.getElementById('retreat-name').value || '').trim();
    var email = (document.getElementById('retreat-email').value || '').trim().toLowerCase();
    var phone = (document.getElementById('retreat-phone').value || '').trim();
    var based = (document.getElementById('retreat-based').value || '').trim();
    var feelsLike = checkedValues('feels_like');
    var goingOn = (document.getElementById('retreat-going-on').value || '').trim();
    var leaveWith = (document.getElementById('retreat-leave-with').value || '').trim();
    var whyNow = (document.getElementById('retreat-why-now').value || '').trim();
    var prior = (document.getElementById('retreat-prior').value || '').trim();
    var priorDetail = (document.getElementById('retreat-prior-detail').value || '').trim();
    var wellbeing = (document.getElementById('retreat-wellbeing').value || '').trim();
    var locations = checkedValues('locations');
    var investment = (document.getElementById('retreat-investment').value || '').trim();
    var heard = (document.getElementById('retreat-heard').value || '').trim();
    var consent = document.getElementById('retreat-consent').checked;

    if (!name || !email || !goingOn || !consent) {
      showError('Please add your name, email, what’s going on, and the consent box.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('That email doesn’t look quite right.');
      return;
    }

    var original = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        phone: phone || null,
        based: based || null,
        feels_like: feelsLike,
        going_on: goingOn,
        leave_with: leaveWith || null,
        why_now: whyNow || null,
        prior_support: prior || null,
        prior_detail: priorDetail || null,
        wellbeing: wellbeing || null,
        locations: locations,
        investment: investment || null,
        heard: heard || null,
        consent: true,
        source: 'life-change-retreat'
      })
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        }).catch(function () {
          return { ok: res.ok, data: {} };
        });
      })
      .then(function (result) {
        if (!result.ok) {
          throw new Error((result.data && result.data.error) || 'Could not send your application.');
        }
        form.hidden = true;
        if (thanksEl) thanksEl.hidden = false;
      })
      .catch(function (err) {
        showError(err.message || 'Something went wrong. Email hello@lilbird.life instead.');
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      });
  });
})();
