// Week generator: starts from the upcoming Monday in NYC time.
// Each week is one host slot. We render 10 weeks out.
window.HOUSE_ARI_WEEKS = (function () {
  const out = [];
  const today = new Date();
  // find next Monday (or today if today is Monday)
  const day = today.getDay(); // 0 sun .. 6 sat
  const diffToMon = (8 - day) % 7 || 7; // always next Monday, not today
  const firstMon = new Date(today);
  firstMon.setDate(today.getDate() + diffToMon);
  firstMon.setHours(0, 0, 0, 0);

  const fmt = (d) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  for (let i = 0; i < 10; i++) {
    const start = new Date(firstMon);
    start.setDate(firstMon.getDate() + i * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    out.push({
      id: `wk-${start.toISOString().slice(0, 10)}`,
      label: `${fmt(start)} – ${fmt(end)}`,
      iso: start.toISOString().slice(0, 10),
      // first week open, all others open by default; flip to taken when filled
      taken: false,
    });
  }
  return out;
})();
