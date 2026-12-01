/* =========================================================
   Clínica Serena — script principal
   Cada parte do site tem sua função de iniciar.
   Sem bibliotecas: só JavaScript puro.
   ========================================================= */

// Atalho para pegar elementos
function $(seletor, raiz) {
  return (raiz || document).querySelector(seletor);
}
function $$(seletor, raiz) {
  return Array.prototype.slice.call((raiz || document).querySelectorAll(seletor));
}

// Lê e grava no localStorage sem quebrar se o navegador bloquear
var armazenamento = {
  ler: function (chave) {
    try { return localStorage.getItem(chave); } catch (e) { return null; }
  },
  gravar: function (chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (e) {}
  }
};

/* ---------- Liga tudo quando a página carrega ---------- */
document.addEventListener('DOMContentLoaded', function () {

});
