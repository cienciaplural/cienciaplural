/* Abre as respostas antes de imprimir ou salvar em PDF e depois deixa a página como estava. */
(function () {
  var abertos = [];
  window.addEventListener('beforeprint', function () {
    abertos = Array.prototype.slice.call(document.querySelectorAll('.material details:not([open])'));
    abertos.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    abertos.forEach(function (d) { d.open = false; });
    abertos = [];
  });
})();
