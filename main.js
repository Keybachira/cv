// Botão "Descarregar PDF" — abre o diálogo de impressão (A4, 1 página)
(function () {
  const btn = document.getElementById('printBtn');
  if (btn) btn.addEventListener('click', () => window.print());

  // Nome sugerido ao guardar como PDF
  const original = document.title;
  window.addEventListener('beforeprint', () => { document.title = 'CV_Aquiles_Goncalves'; });
  window.addEventListener('afterprint', () => { document.title = original; });
})();
