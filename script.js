(function () {
  const weeks = window.HOUSE_ARI_WEEKS || [];

  // start-date pill
  const startEl = document.getElementById('start-date');
  if (startEl && weeks[0]) {
    startEl.textContent = `starting ${weeks[0].label.split(' – ')[0]}`;
  }

  // week list
  const list = document.getElementById('week-list');
  if (list) {
    list.innerHTML = weeks
      .map((w, i) => {
        const status = w.taken ? 'taken' : 'open';
        const statusText = w.taken ? 'taken' : 'open';
        const sub = i === 0 ? 'next up' : i === 1 ? 'the week after' : i < 4 ? 'soon' : 'down the line';
        return `
          <li class="week ${status}" data-week="${w.iso}">
            <div class="wk-date">${w.label}</div>
            <div class="wk-label">${sub}</div>
            <div class="wk-status">${statusText}</div>
          </li>
        `;
      })
      .join('');

    // click row -> jump to form + preselect
    list.addEventListener('click', (e) => {
      const row = e.target.closest('.week');
      if (!row || row.classList.contains('taken')) return;
      const select = document.getElementById('week-select');
      if (select) select.value = row.dataset.week;
      document.getElementById('host').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // populate week select in form
  const select = document.getElementById('week-select');
  if (select) {
    select.innerHTML = weeks
      .filter((w) => !w.taken)
      .map((w) => `<option value="${w.iso}">${w.label}</option>`)
      .join('');
  }

  // form submit -> mailto
  const form = document.getElementById('host-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const contact = (data.get('contact') || '').toString().trim();
      const hood = (data.get('hood') || '').toString().trim();
      const week = (data.get('week') || '').toString().trim();
      const spot = (data.get('spot') || '').toString().trim();
      const want = (data.get('want') || '').toString().trim();

      if (!name || !contact) {
        form.querySelector('input[name="name"]').focus();
        return;
      }

      const weekLabel = (weeks.find((w) => w.iso === week) || {}).label || week;

      const subject = `Housing Ari · ${weekLabel} · ${name}`;
      const body =
        `hi! i can host ari.\n\n` +
        `name: ${name}\n` +
        `contact: ${contact}\n` +
        `neighborhood: ${hood || '(not given)'}\n` +
        `week: ${weekLabel}\n\n` +
        `the spot:\n${spot || '(none described)'}\n\n` +
        `what i want ari to build with me:\n${want || '(open to anything)'}\n\n` +
        `— sent from house-ari.jellyjelly`;

      const href = `mailto:ari@jellyjelly.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
    });
  }
})();
