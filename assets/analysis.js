/* Presentation only: expand the trend without touching acquisition or service state. */
(() => {
  const resize = () => {
    window.dispatchEvent(new Event('resize'));
    const graph = document.querySelector('#diag-trend');
    const plot = graph?.querySelector('.js-plotly-plot');
    if (plot && window.Plotly) {
      window.Plotly.relayout(plot, {height: graph.clientHeight}).catch(() => {});
    }
  };
  const updateButton = (card, expanded) => {
    const button = card.querySelector('.analysis-expand');
    button.setAttribute('aria-pressed', String(expanded));
    button.querySelector('span').textContent = expanded ? ' Restore trend (Esc)' : ' Expand trend';
  };
  const restore = () => {
    document.querySelectorAll('.trend-card.is-expanded').forEach(card => {
      card.classList.remove('is-expanded');
      updateButton(card, false);
    });
    resize();
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('.analysis-expand');
    if (!button) return;
    const card = button.closest('.trend-card');
    const expanded = card.classList.toggle('is-expanded');
    updateButton(card, expanded);
    resize();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') restore();
  });
})();
