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

/* ---------- Busca com abas ---------- */
var DADOS_BUSCA = {
  especialidades: ['Clínica geral', 'Cardiologia', 'Pediatria', 'Dermatologia', 'Ortopedia', 'Nutrição',
    'Ginecologia', 'Oftalmologia', 'Psicologia', 'Endocrinologia', 'Otorrinolaringologia', 'Fisioterapia'],
  medicos: ['Dra. Helena Rocha (Cardiologia)', 'Dr. Marcos Lima (Clínica geral)', 'Dra. Ana Torres (Pediatria)',
    'Dr. Paulo Reis (Ortopedia)', 'Dra. Júlia Campos (Dermatologia)', 'Dr. Renato Alves (Nutrição)'],
  exames: ['Hemograma completo', 'Eletrocardiograma', 'Ultrassonografia', 'Raio-X', 'Teste ergométrico',
    'Glicemia em jejum', 'Colesterol e triglicerídeos', 'Holter 24h']
};
var PLACEHOLDERS = {
  especialidades: 'Digite uma especialidade, ex.: cardiologia',
  medicos: 'Digite o nome do médico, ex.: Helena',
  exames: 'Digite um exame, ex.: hemograma'
};

// Tira acentos para a busca achar "nutricao" e "nutrição"
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function iniciarBusca() {
  var abas = $$('.aba');
  var campo = $('#campoBusca');
  var lista = $('#resultadosBusca');
  var contagem = $('#contagemBusca');
  var painel = $('#painel-busca');
  if (!campo) return;
  var tipoAtual = 'especialidades';

  function mostrarResultados() {
    var termo = normalizar(campo.value.trim());
    var itens = DADOS_BUSCA[tipoAtual].filter(function (item) {
      return normalizar(item).indexOf(termo) !== -1;
    });
    lista.innerHTML = '';
    itens.forEach(function (item) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#contato';
      a.dataset.item = item;
      // Destaca a parte digitada com <mark>
      var pos = normalizar(item).indexOf(termo);
      if (termo && pos !== -1) {
        a.appendChild(document.createTextNode(item.slice(0, pos)));
        var mark = document.createElement('mark');
        mark.textContent = item.slice(pos, pos + termo.length);
        a.appendChild(mark);
        a.appendChild(document.createTextNode(item.slice(pos + termo.length)));
      } else {
        a.textContent = item;
      }
      li.appendChild(a);
      lista.appendChild(li);
    });
    if (itens.length === 0) {
      contagem.textContent = 'Nada encontrado para "' + campo.value + '". Tente outra palavra ou fale com a recepção.';
    } else {
      contagem.textContent = itens.length + (itens.length === 1 ? ' resultado' : ' resultados');
    }
  }

  function selecionarAba(aba, focar) {
    abas.forEach(function (outra) {
      var ativa = outra === aba;
      outra.setAttribute('aria-selected', ativa ? 'true' : 'false');
      outra.tabIndex = ativa ? 0 : -1;
    });
    tipoAtual = aba.dataset.tipo;
    painel.setAttribute('aria-labelledby', aba.id);
    campo.placeholder = PLACEHOLDERS[tipoAtual];
    if (focar) aba.focus();
    mostrarResultados();
  }

  abas.forEach(function (aba, i) {
    aba.addEventListener('click', function () { selecionarAba(aba, false); });
    // Setas do teclado trocam de aba (padrão ARIA de abas)
    aba.addEventListener('keydown', function (e) {
      var novo = null;
      if (e.key === 'ArrowRight') novo = abas[(i + 1) % abas.length];
      if (e.key === 'ArrowLeft') novo = abas[(i - 1 + abas.length) % abas.length];
      if (e.key === 'Home') novo = abas[0];
      if (e.key === 'End') novo = abas[abas.length - 1];
      if (novo) { e.preventDefault(); selecionarAba(novo, true); }
    });
  });

  campo.addEventListener('input', mostrarResultados);

  // Clicar num resultado de especialidade já preenche o formulário
  lista.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;
    var select = $('#especialidade');
    if (select && tipoAtual === 'especialidades') {
      select.value = link.dataset.item;
      if (select.value !== link.dataset.item) select.value = '';
    }
  });

  mostrarResultados();
}

/* ---------- Liga tudo quando a página carrega ---------- */
document.addEventListener('DOMContentLoaded', function () {

  iniciarBusca();

});
