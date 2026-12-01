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

/* ---------- Carrossel ---------- */
function iniciarCarrossel() {
  var trilho = $('#carrosselTrilho');
  if (!trilho) return;
  var slides = $$('.slide', trilho);
  var pontos = $('#carrosselPontos');
  var botaoPausa = $('#carrosselPausa');
  var atual = 0;
  var timer = null;
  var pausadoPeloUsuario = false;

  slides.forEach(function (slide, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Ver foto ' + (i + 1) + ': ' + slide.querySelector('strong').textContent);
    b.addEventListener('click', function () { irPara(i); });
    pontos.appendChild(b);
  });

  function irPara(i) {
    atual = (i + slides.length) % slides.length;
    trilho.style.transform = 'translateX(-' + atual * 100 + '%)';
    slides.forEach(function (s, j) {
      s.setAttribute('aria-hidden', j === atual ? 'false' : 'true');
      // tira os links/imagens escondidos da ordem do teclado
      s.inert = j !== atual;
    });
    $$('button', pontos).forEach(function (b, j) {
      if (j === atual) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function animacoesReduzidas() {
    return document.documentElement.classList.contains('reduzir-animacoes') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function tocar() {
    parar();
    if (pausadoPeloUsuario || animacoesReduzidas()) return;
    timer = setInterval(function () { irPara(atual + 1); }, 6000);
  }
  function parar() { clearInterval(timer); timer = null; }

  $('#carrosselAnterior').addEventListener('click', function () { irPara(atual - 1); });
  $('#carrosselProximo').addEventListener('click', function () { irPara(atual + 1); });

  botaoPausa.addEventListener('click', function () {
    pausadoPeloUsuario = !pausadoPeloUsuario;
    botaoPausa.setAttribute('aria-pressed', pausadoPeloUsuario ? 'true' : 'false');
    botaoPausa.textContent = pausadoPeloUsuario ? 'Continuar' : 'Pausar';
    if (pausadoPeloUsuario) parar(); else tocar();
  });

  // Pausa quando o mouse ou o foco do teclado está no carrossel (WCAG 2.2.2)
  var caixa = $('#carrossel');
  caixa.addEventListener('mouseenter', parar);
  caixa.addEventListener('mouseleave', tocar);
  caixa.addEventListener('focusin', parar);
  caixa.addEventListener('focusout', tocar);

  // Arrastar com o dedo no celular
  var inicioX = null;
  trilho.addEventListener('touchstart', function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
  trilho.addEventListener('touchend', function (e) {
    if (inicioX === null) return;
    var diferenca = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(diferenca) > 50) irPara(atual + (diferenca < 0 ? 1 : -1));
    inicioX = null;
  });

  // O painel de acessibilidade avisa quando "reduzir animações" muda
  document.addEventListener('serena:animacoes', tocar);

  irPara(0);
  tocar();
}

/* ---------- Formulário de contato ---------- */
function iniciarFormulario() {
  var form = $('#formContato');
  if (!form) return;
  var telefone = $('#telefone');
  var mensagem = $('#mensagem');
  var contador = $('#contador-mensagem');
  var retorno = $('#retornoForm');

  // Máscara de telefone: (61) 90000-0000
  telefone.addEventListener('input', function () {
    var n = telefone.value.replace(/\D/g, '').slice(0, 11);
    var t = n;
    if (n.length > 2) t = '(' + n.slice(0, 2) + ') ' + n.slice(2);
    if (n.length > 7) t = '(' + n.slice(0, 2) + ') ' + n.slice(2, n.length - 4) + '-' + n.slice(n.length - 4);
    telefone.value = t;
  });

  mensagem.addEventListener('input', function () {
    contador.textContent = mensagem.value.length + ' de 500 caracteres';
  });

  var regras = {
    nome: function (v) { return v.trim().split(/\s+/).length >= 2 ? '' : 'Digite nome e sobrenome.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Digite um e-mail válido, como nome@email.com.'; },
    telefone: function (v) { return v === '' || v.replace(/\D/g, '').length >= 10 ? '' : 'Telefone incompleto. Use DDD + número.'; },
    especialidade: function (v) { return v ? '' : 'Escolha uma especialidade.'; },
    consentimento: function (v, el) { return el.checked ? '' : 'Marque o aceite para a clínica poder responder.'; }
  };

  function validarCampo(el) {
    var regra = regras[el.name];
    if (!regra) return true;
    var erro = regra(el.value, el);
    var caixaErro = $('#erro-' + el.name);
    caixaErro.textContent = erro;
    el.setAttribute('aria-invalid', erro ? 'true' : 'false');
    return !erro;
  }

  Object.keys(regras).forEach(function (nome) {
    var el = form.elements[nome];
    el.addEventListener('blur', function () { if (el.value || el.type === 'checkbox') validarCampo(el); });
    el.addEventListener('change', function () { if (el.getAttribute('aria-invalid') === 'true') validarCampo(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var primeiroErro = null;
    Object.keys(regras).forEach(function (nome) {
      var el = form.elements[nome];
      if (!validarCampo(el) && !primeiroErro) primeiroErro = el;
    });
    if (primeiroErro) {
      retorno.textContent = 'Confira os campos marcados em vermelho.';
      primeiroErro.focus();
      return;
    }
    // Sem servidor: só simula o envio (projeto acadêmico)
    var nome = form.elements.nome.value.trim().split(' ')[0];
    retorno.textContent = 'Mensagem enviada, ' + nome + '! A recepção responde em até 1 dia útil.';
    form.reset();
    contador.textContent = '0 de 500 caracteres';
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  });
}

/* ---------- Modo claro / escuro ---------- */
function aplicarTema(tema) {
  document.documentElement.setAttribute('data-tema', tema);
  armazenamento.gravar('serena-tema', tema);
  var botao = $('#botaoTema');
  if (botao) botao.setAttribute('aria-pressed', tema === 'escuro' ? 'true' : 'false');
  var opcao = $('[data-opcao="escuro"]');
  if (opcao) opcao.checked = tema === 'escuro';
}

function iniciarTema() {
  var salvo = armazenamento.ler('serena-tema');
  // Sem escolha salva, segue a preferência do sistema operacional
  if (!salvo) salvo = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
  aplicarTema(salvo);
  var botao = $('#botaoTema');
  if (botao) {
    botao.addEventListener('click', function () {
      var atual = document.documentElement.getAttribute('data-tema');
      aplicarTema(atual === 'escuro' ? 'claro' : 'escuro');
    });
  }
}

/* ---------- Painel de acessibilidade ---------- */
var CLASSES_OPCOES = {
  contraste: 'alto-contraste',
  links: 'destacar-links',
  espaco: 'espaco-maior',
  leitura: 'leitura-facil',
  animacoes: 'reduzir-animacoes'
};
var TAMANHOS = [90, 100, 112, 125, 140];

function aplicarPreferencias() {
  var html = document.documentElement;
  var prefs = JSON.parse(armazenamento.ler('serena-acessibilidade') || '{}');
  Object.keys(CLASSES_OPCOES).forEach(function (op) {
    html.classList.toggle(CLASSES_OPCOES[op], !!prefs[op]);
    var input = $('[data-opcao="' + op + '"]');
    if (input) input.checked = !!prefs[op];
  });
  var tamanho = prefs.tamanho || 100;
  html.style.fontSize = tamanho + '%';
  var saida = $('#tamanhoAtual');
  if (saida) saida.textContent = tamanho + '%';
  return prefs;
}

function iniciarAcessibilidade() {
  var prefs = aplicarPreferencias();
  var painel = $('#painelAcessibilidade');
  var fundo = $('#painelFundo');
  var botao = $('#botaoAcessibilidade');
  if (!painel) return;

  function salvar() {
    armazenamento.gravar('serena-acessibilidade', JSON.stringify(prefs));
    aplicarPreferencias();
  }

  function abrir() {
    painel.hidden = false;
    fundo.hidden = false;
    if (botao) botao.setAttribute('aria-expanded', 'true');
    $('#fecharPainel').focus();
  }
  function fechar() {
    painel.hidden = true;
    fundo.hidden = true;
    if (botao) { botao.setAttribute('aria-expanded', 'false'); botao.focus(); }
  }

  if (botao) botao.addEventListener('click', abrir);
  $$('[data-abrir-acessibilidade]').forEach(function (link) {
    link.addEventListener('click', function (e) { e.preventDefault(); abrir(); });
  });
  $('#fecharPainel').addEventListener('click', fechar);
  fundo.addEventListener('click', fechar);

  // Esc fecha, e o Tab fica preso dentro do painel enquanto ele está aberto
  painel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
    if (e.key !== 'Tab') return;
    var focaveis = $$('button, input, [href]', painel);
    var primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  });

  $$('[data-opcao]', painel).forEach(function (input) {
    input.addEventListener('change', function () {
      var op = input.dataset.opcao;
      if (op === 'escuro') { aplicarTema(input.checked ? 'escuro' : 'claro'); return; }
      prefs[op] = input.checked;
      salvar();
      if (op === 'animacoes') document.dispatchEvent(new Event('serena:animacoes'));
    });
  });

  $$('[data-fonte]', painel).forEach(function (b) {
    b.addEventListener('click', function () {
      var i = TAMANHOS.indexOf(prefs.tamanho || 100) + Number(b.dataset.fonte);
      prefs.tamanho = TAMANHOS[Math.max(0, Math.min(TAMANHOS.length - 1, i))];
      salvar();
    });
  });

  $('#restaurarPadrao').addEventListener('click', function () {
    prefs = {};
    salvar();
    aplicarTema('claro');
    document.dispatchEvent(new Event('serena:animacoes'));
  });
}

/* ---------- Página de login ---------- */
function iniciarLogin() {
  var form = $('#formLogin');
  if (!form) return;
  var senha = $('#senha');
  var mostrar = $('#mostrarSenha');
  var retorno = $('#retornoLogin');

  mostrar.addEventListener('click', function () {
    var visivel = senha.type === 'text';
    senha.type = visivel ? 'password' : 'text';
    mostrar.textContent = visivel ? 'Mostrar' : 'Ocultar';
    mostrar.setAttribute('aria-pressed', visivel ? 'false' : 'true');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.elements.email;
    var erroEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value) ? '' : 'Digite o e-mail cadastrado, como nome@email.com.';
    var erroSenha = senha.value.length >= 6 ? '' : 'A senha tem no mínimo 6 caracteres.';
    $('#erro-email').textContent = erroEmail;
    $('#erro-senha').textContent = erroSenha;
    email.setAttribute('aria-invalid', erroEmail ? 'true' : 'false');
    senha.setAttribute('aria-invalid', erroSenha ? 'true' : 'false');
    if (erroEmail) { email.focus(); return; }
    if (erroSenha) { senha.focus(); return; }
    // Projeto sem back-end: o login é só demonstração
    retorno.textContent = 'Login de demonstração feito. Num site real, aqui abriria a área do paciente.';
  });
}

/* ---------- Menu no celular ---------- */
function iniciarMenu() {
  var botao = $('#menuBotao');
  var menu = $('#menuPrincipal');
  if (!botao) return;
  botao.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botao.querySelector('.visualmente-oculto').textContent = aberto ? 'Fechar menu' : 'Abrir menu';
  });
  $$('a', menu).forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Liga tudo quando a página carrega ---------- */
document.addEventListener('DOMContentLoaded', function () {
  iniciarTema();

  iniciarAcessibilidade();

  iniciarMenu();

  iniciarBusca();

  iniciarCarrossel();

  iniciarFormulario();

  iniciarLogin();
});
