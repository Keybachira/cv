// Se o visitante imprimir a página (Ctrl/Cmd+P), o PDF guardado ganha um nome limpo.
(function () {
  const original = document.title;
  window.addEventListener('beforeprint', () => { document.title = 'CV_Aquiles_Goncalves'; });
  window.addEventListener('afterprint', () => { document.title = original; });
})();
