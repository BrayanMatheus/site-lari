/* =====================================================================
   Comportamento do site (cada seção tem seu bloco, na mesma ordem da página).
   Linkado no index.html com:  <script src="js/script.js"></script>
   Os textos que você edita ficam marcados com "TROQUE AQUI" ou com comentários.
   ===================================================================== */

// Vira e desvira as cartas ao tocar
document.querySelectorAll('.card').forEach(function (card) {
  var botao = card.querySelector('.card__botao');
  var verso = card.querySelector('.face--verso');
  var foto = verso.querySelector('img');

  botao.addEventListener('click', function () {
    var virado = card.classList.toggle('virado');
    botao.setAttribute('aria-pressed', virado ? 'true' : 'false');
  });

  // Enquanto a foto não existir, mostra só o fundo colorido com o título
  foto.addEventListener('error', function () {
    verso.classList.add('sem-foto');
  });
});

// ===== Botão surpresa =====
// Escreva aqui as suas mensagens. Pode adicionar, trocar ou remover linhas
// (cada texto entre aspas, separado por vírgula).
var mensagensSurpresa = [
  "Você é especial ❤",
  "Eu te amo meu amor ❤",
  "Eu te amo infinitamente ❤",
  "Você é linda ❤",
  "Teu jeito me traz paz ❤",
  "Você é luz ❤",
  "Você é alegria ❤",
  "Você é motivação ❤",
  "Você é incrível ❤",
  "Você é uma princesa ❤",
  "Eu tenho tanto orgulho de você ❤",
  "A mais linda de todas 😍",
  "Amo sua voz ❤",
  "Amo você ❤",
  "Amo sua risada ❤",
  "Amo você por completa ❤",
  "Você é perfeita ❤"
];

var botaoSurpresa = document.getElementById('botao-surpresa');
var caixaSurpresa = document.getElementById('mensagem-surpresa');
var ultimoIndice = -1;

botaoSurpresa.addEventListener('click', function () {
  var indice = Math.floor(Math.random() * mensagensSurpresa.length);

  // Evita repetir a mesma mensagem duas vezes seguidas
  if (mensagensSurpresa.length > 1) {
    while (indice === ultimoIndice) {
      indice = Math.floor(Math.random() * mensagensSurpresa.length);
    }
  }
  ultimoIndice = indice;

  caixaSurpresa.textContent = mensagensSurpresa[indice];

  // Reinicia a animação de entrada a cada clique
  caixaSurpresa.classList.remove('aparece');
  void caixaSurpresa.offsetWidth;
  caixaSurpresa.classList.add('aparece');

  botaoSurpresa.textContent = 'Lembrete';
});

// ===== Quebra-cabeça =====
// Para trocar a imagem, altere SÓ o caminho abaixo. Exemplo com foto sua:
//   var IMAGEM_QUEBRA_CABECA = "img/nossa-foto.jpg";
// (de preferência uma foto quadrada; se não for, ela é cortada no centro)
var IMAGEM_QUEBRA_CABECA = "img/nossa foto.jpg";

// Quantidade de peças por lado: 3 = 9 peças, 4 = 16 peças
var TAMANHO_GRADE = 5;

// Imagem usada caso a de cima não carregue (por exemplo, sem internet)
var IMAGEM_RESERVA = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">' +
  '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0" stop-color="#4a1a31"/><stop offset="1" stop-color="#d4566f"/>' +
  '</linearGradient></defs>' +
  '<rect width="800" height="800" fill="url(#g)"/>' +
  '<circle cx="140" cy="660" r="70" fill="#e3b98a" opacity=".45"/>' +
  '<circle cx="680" cy="150" r="90" fill="#f6d9dc" opacity=".25"/>' +
  '<path fill="#f6d9dc" d="M400 650 L170 420 C90 335 145 190 270 190 C335 190 380 228 400 275 C420 228 465 190 530 190 C655 190 710 335 630 420 Z"/>' +
  '</svg>'
);

(function () {
  var N = TAMANHO_GRADE;
  var secao = document.getElementById('quebra-cabeca');
  var grade = document.getElementById('quebra-grade');
  var mensagemFinal = document.getElementById('quebra-final');
  var areaCoracoes = document.getElementById('quebra-coracoes');
  var botaoEmbaralhar = document.getElementById('quebra-embaralhar');

  var pecas = [];   // pecas[i] = elemento da peça i
  var ordem = [];   // ordem[posicao] = número da peça que está nessa posição
  var concluido = false;

  // ----- posicionamento -----
  function colocar(i) {
    var pos = ordem.indexOf(i);
    pecas[i].style.left = ((pos % N) * 100 / N) + '%';
    pecas[i].style.top = (Math.floor(pos / N) * 100 / N) + '%';
  }

  function atualizarCertas() {
    var todas = true;
    pecas.forEach(function (el, i) {
      var certa = ordem.indexOf(i) === i;
      el.classList.toggle('certa', certa);
      if (!certa) todas = false;
    });
    if (todas && !concluido) concluir();
  }

  // ----- embaralhar -----
  function embaralhar() {
    var total = N * N;
    var tentativas = 0;
    var algumaCerta;

    do {
      ordem = [];
      for (var i = 0; i < total; i++) ordem.push(i);
      for (var j = total - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = ordem[j]; ordem[j] = ordem[k]; ordem[k] = tmp;
      }
      // começa sem nenhuma peça no lugar certo
      algumaCerta = ordem.some(function (p, pos) { return p === pos; });
      tentativas++;
    } while (algumaCerta && tentativas < 200);

    concluido = false;
    secao.classList.remove('completo');
    mensagemFinal.hidden = true;
    mensagemFinal.classList.remove('aparece');
    areaCoracoes.innerHTML = '';
    botaoEmbaralhar.textContent = 'Embaralhar de novo';

    pecas.forEach(function (el, i) { colocar(i); });
    atualizarCertas();
  }

  // ----- conclusão -----
  function concluir() {
    concluido = true;
    secao.classList.add('completo');
    mensagemFinal.hidden = false;
    mensagemFinal.classList.remove('aparece');
    void mensagemFinal.offsetWidth;
    mensagemFinal.classList.add('aparece');
    botaoEmbaralhar.textContent = 'Jogar de novo';
    soltarCoracoes();
  }

  function soltarCoracoes() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (var i = 0; i < 18; i++) {
      var c = document.createElement('span');
      c.className = 'coracao-flutuante';
      c.textContent = '\u2764';
      c.style.left = (Math.random() * 100) + '%';
      c.style.fontSize = (14 + Math.random() * 22) + 'px';
      c.style.animationDelay = (Math.random() * 1.4) + 's';
      areaCoracoes.appendChild(c);
    }
    setTimeout(function () { areaCoracoes.innerHTML = ''; }, 5000);
  }

  // ----- arrastar (mouse e toque) -----
  function ligarArraste(el, i) {
    var ativo = false;
    var idPonteiro = null;
    var inicioX = 0;
    var inicioY = 0;

    el.addEventListener('pointerdown', function (e) {
      if (concluido || el.classList.contains('certa')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      ativo = true;
      idPonteiro = e.pointerId;
      inicioX = e.clientX;
      inicioY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.classList.add('arrastando');
      e.preventDefault();
    });

    el.addEventListener('pointermove', function (e) {
      if (!ativo || e.pointerId !== idPonteiro) return;
      el.style.transform =
        'translate(' + (e.clientX - inicioX) + 'px,' + (e.clientY - inicioY) + 'px) scale(1.05)';
    });

    function soltar(e, cancelado) {
      if (!ativo || e.pointerId !== idPonteiro) return;
      ativo = false;
      el.classList.remove('arrastando');
      el.style.transform = '';

      if (!cancelado) {
        var r = grade.getBoundingClientRect();
        var coluna = Math.floor((e.clientX - r.left) / (r.width / N));
        var linha = Math.floor((e.clientY - r.top) / (r.height / N));
        var dentro = coluna >= 0 && coluna < N && linha >= 0 && linha < N;

        if (dentro) {
          var destino = linha * N + coluna;
          var origem = ordem.indexOf(i);
          var outra = ordem[destino];

          if (destino !== origem && !pecas[outra].classList.contains('certa')) {
            ordem[destino] = i;
            ordem[origem] = outra;
            colocar(i);
            colocar(outra);
            atualizarCertas();
          }
        }
      }
    }

    el.addEventListener('pointerup', function (e) { soltar(e, false); });
    el.addEventListener('pointercancel', function (e) { soltar(e, true); });
  }

  // ----- montagem das peças a partir da imagem -----
  function montar(origem, largura, altura) {
    var menor = Math.min(largura, altura);
    var kx = largura / menor;  // quanto a imagem excede o quadrado na horizontal
    var ky = altura / menor;   // e na vertical (corte centralizado)

    grade.innerHTML = '';
    pecas = [];

    for (var i = 0; i < N * N; i++) {
      var coluna = i % N;
      var linha = Math.floor(i / N);

      var el = document.createElement('div');
      el.className = 'peca';
      el.style.width = (100 / N) + '%';
      el.style.height = (100 / N) + '%';

      var miolo = document.createElement('div');
      miolo.className = 'peca__miolo';

      var img = document.createElement('img');
      img.src = origem;
      img.alt = '';
      img.draggable = false;
      img.style.width = (N * kx * 100) + '%';
      img.style.height = (N * ky * 100) + '%';
      img.style.left = (-(coluna + N * (kx - 1) / 2) * 100) + '%';
      img.style.top = (-(linha + N * (ky - 1) / 2) * 100) + '%';

      miolo.appendChild(img);
      el.appendChild(miolo);
      grade.appendChild(el);
      pecas.push(el);
      ligarArraste(el, i);
    }

    embaralhar();
  }

  botaoEmbaralhar.addEventListener('click', embaralhar);

  // Carrega a imagem; se falhar, usa a imagem reserva
  var carregador = new Image();
  var usouReserva = false;

  carregador.onload = function () {
    montar(carregador.src, carregador.naturalWidth, carregador.naturalHeight);
  };
  carregador.onerror = function () {
    if (!usouReserva) {
      usouReserva = true;
      carregador.src = IMAGEM_RESERVA;
    }
  };
  carregador.src = IMAGEM_QUEBRA_CABECA;
})();

// ===== Um caminho até você =====
// Escreva aqui as três mensagens, na ordem em que os corações aparecem no caminho
// (cada texto entre aspas, separado por vírgula).
var MENSAGENS_CAMINHO = [
  "Você tem me mostrado o caminho que eu quero seguir ❤",
  "Você ilumina a minha vida ❤",
  "Amar você, me transformou em uma pessoa 1000x melhor ❤"
];

// Em que ponto do caminho certo cada coração aparece: 0 = começo, 1 = fim
var POSICOES_CORACOES = [0.25, 0.5, 0.75];

(function () {
  // ----- medidas do labirinto (mesmo sistema de coordenadas do SVG) -----
  var LARGURA = 320;
  var ALTURA = 592;
  var COLUNAS = 10;
  var LINHAS = 16;
  var CELULA = 30;
  var ORIGEM_X = 10;
  var ORIGEM_Y = 12;
  var SAIDA_COLUNA = 5;       // coluna da saída, na parte de baixo do labirinto
  var DISTANCIA_SAIDA = 52;   // da saída do labirinto até o centro do coração grande

  // Coração que a usuária controla
  var RAIO_CORACAO = 6;       // "tamanho" do coração para bater nas paredes
  var ESPESSURA_PAREDE = 2;
  var RAIO_COLISAO = RAIO_CORACAO + ESPESSURA_PAREDE / 2;
  var RAIO_COLETA = 12;       // distância para pegar um coração colecionável
  var RAIO_CHEGADA = 18;      // distância para tocar o coração grande
  var PASSO_MOVIMENTO = 1.5;  // passo curto: o coração nunca atravessa uma parede

  var svgNS = 'http://www.w3.org/2000/svg';
  var ESTRELA = 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z';

  var secao = document.getElementById('caminho');
  var campo = document.getElementById('caminho-campo');
  var paredes = document.getElementById('caminho-paredes');
  var partida = document.getElementById('caminho-partida');
  var destino = document.getElementById('caminho-destino');
  var camadaEstrelas = document.getElementById('caminho-estrelas');
  var camadaItens = document.getElementById('caminho-itens');
  var camadaBrilhos = document.getElementById('caminho-brilhos');
  var jogador = document.getElementById('caminho-jogador');
  var aviso = document.getElementById('caminho-aviso');
  var contador = document.getElementById('caminho-contador');
  var mensagemFinal = document.getElementById('caminho-final');
  var areaCoracoes = document.getElementById('caminho-coracoes');
  var botaoRecomecar = document.getElementById('caminho-recomecar');

  // ----- geometria do labirinto -----
  function centro(coluna, linha) {
    return { x: ORIGEM_X + coluna * CELULA + CELULA / 2, y: ORIGEM_Y + linha * CELULA + CELULA / 2 };
  }

  function indice(coluna, linha) { return linha * COLUNAS + coluna; }

  function chave(a, b) { return Math.min(a, b) + '-' + Math.max(a, b); }

  // Gerador de números "aleatórios" com semente fixa: o labirinto é sempre o mesmo.
  // Para ver outro desenho de labirinto, troque o número da semente.
  var semente = 5;
  function aleatorio() {
    semente |= 0;
    semente = (semente + 0x6D2B79F5) | 0;
    var t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  var passagens = {};        // passagens abertas entre células vizinhas
  var noCaminho = [];        // true se a célula faz parte do caminho certo
  var caminhoCelulas = [];   // o caminho certo: lista de células, da entrada à saída

  function vizinhas(i) {
    var c = i % COLUNAS;
    var l = Math.floor(i / COLUNAS);
    var lista = [];
    if (c > 0) lista.push(i - 1);
    if (c < COLUNAS - 1) lista.push(i + 1);
    if (l > 0) lista.push(i - COLUNAS);
    if (l < LINHAS - 1) lista.push(i + COLUNAS);
    return lista;
  }

  // Labirinto "perfeito" (um único caminho entre quaisquer duas células)
  function gerarLabirinto() {
    var total = COLUNAS * LINHAS;
    var visitada = [];
    var pai = [];
    for (var i = 0; i < total; i++) { visitada.push(false); pai.push(-1); noCaminho.push(false); }

    var pilha = [0];
    visitada[0] = true;
    while (pilha.length > 0) {
      var atual = pilha[pilha.length - 1];
      var livres = vizinhas(atual).filter(function (v) { return !visitada[v]; });
      if (livres.length === 0) { pilha.pop(); continue; }

      var alvo = livres[Math.floor(aleatorio() * livres.length)];
      passagens[chave(atual, alvo)] = true;
      pai[alvo] = atual;
      visitada[alvo] = true;
      pilha.push(alvo);
    }

    // o caminho certo vai da primeira célula (canto de cima, à esquerda)
    // até a célula da saída (embaixo, na coluna SAIDA_COLUNA)
    var n = (LINHAS - 1) * COLUNAS + SAIDA_COLUNA;
    while (n !== -1) { caminhoCelulas.push(n); noCaminho[n] = true; n = pai[n]; }
    caminhoCelulas.reverse();
  }

  // ----- paredes (desenho e colisão) -----
  var listaParedes = [];

  function parede(x1, y1, x2, y2) {
    listaParedes.push({
      x1: Math.min(x1, x2), y1: Math.min(y1, y2),
      x2: Math.max(x1, x2), y2: Math.max(y1, y2)
    });
  }

  function desenharParedes() {
    var x0 = ORIGEM_X;
    var y0 = ORIGEM_Y;
    var x1 = ORIGEM_X + COLUNAS * CELULA;
    var y1 = ORIGEM_Y + LINHAS * CELULA;
    var saidaEsq = ORIGEM_X + SAIDA_COLUNA * CELULA;   // abertura da saída, embaixo
    var saidaDir = saidaEsq + CELULA;

    // borda externa, com a abertura da saída
    var d = 'M' + saidaEsq + ' ' + y1 + ' H' + x0 + ' V' + y0 + ' H' + x1 + ' V' + y1 + ' H' + saidaDir;
    parede(x0, y1, saidaEsq, y1);
    parede(saidaDir, y1, x1, y1);
    parede(x0, y0, x0, y1);
    parede(x0, y0, x1, y0);
    parede(x1, y0, x1, y1);

    // paredes internas
    for (var l = 0; l < LINHAS; l++) {
      for (var c = 0; c < COLUNAS; c++) {
        var i = indice(c, l);
        var x = ORIGEM_X + c * CELULA;
        var y = ORIGEM_Y + l * CELULA;

        if (c < COLUNAS - 1 && !passagens[chave(i, i + 1)]) {
          d += ' M' + (x + CELULA) + ' ' + y + ' V' + (y + CELULA);
          parede(x + CELULA, y, x + CELULA, y + CELULA);
        }
        if (l < LINHAS - 1 && !passagens[chave(i, i + COLUNAS)]) {
          d += ' M' + x + ' ' + (y + CELULA) + ' H' + (x + CELULA);
          parede(x, y + CELULA, x + CELULA, y + CELULA);
        }
      }
    }
    paredes.setAttribute('d', d);
  }

  // O coração (círculo) bate em alguma parede ou na borda da tela?
  function bate(px, py) {
    if (px < RAIO_CORACAO || px > LARGURA - RAIO_CORACAO ||
        py < RAIO_CORACAO || py > ALTURA - RAIO_CORACAO) return true;

    var limite = RAIO_COLISAO * RAIO_COLISAO;
    for (var i = 0; i < listaParedes.length; i++) {
      var w = listaParedes[i];
      var nx = Math.max(w.x1, Math.min(px, w.x2));
      var ny = Math.max(w.y1, Math.min(py, w.y2));
      var dx = px - nx;
      var dy = py - ny;
      if (dx * dx + dy * dy < limite) return true;
    }
    return false;
  }

  gerarLabirinto();
  desenharParedes();

  var pontosCelulas = caminhoCelulas.map(function (i) {
    return centro(i % COLUNAS, Math.floor(i / COLUNAS));
  });
  var pontoInicial = pontosCelulas[0];
  var ultimaCelula = pontosCelulas[pontosCelulas.length - 1];

  // o coração grande fica logo abaixo da saída do labirinto
  var pontoGrande = { x: ultimaCelula.x, y: ORIGEM_Y + LINHAS * CELULA + DISTANCIA_SAIDA };

  partida.setAttribute('cx', pontoInicial.x);
  partida.setAttribute('cy', pontoInicial.y);
  destino.setAttribute('transform', 'translate(' + pontoGrande.x + ' ' + pontoGrande.y + ')');

  var concluido = false;
  var tempoAviso = null;
  var itens = [];
  var cx = pontoInicial.x;           // posição do coração
  var cy = pontoInicial.y;

  // ----- pequenos brilhos nos becos sem saída -----
  (function () {
    var becos = [];
    for (var i = 0; i < COLUNAS * LINHAS; i++) {
      if (noCaminho[i]) continue;
      var abertas = vizinhas(i).filter(function (v) { return passagens[chave(i, v)]; });
      if (abertas.length === 1) becos.push(i);
    }
    becos.filter(function (_, n) { return n % 4 === 0; }).slice(0, 14).forEach(function (i, n) {
      var p = centro(i % COLUNAS, Math.floor(i / COLUNAS));
      var estrela = document.createElementNS(svgNS, 'path');
      estrela.setAttribute('d', ESTRELA);
      estrela.setAttribute('class', 'estrela-fundo');
      estrela.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') scale(.75)');
      estrela.style.animationDelay = (n * 0.6) + 's';
      camadaEstrelas.appendChild(estrela);
    });
  })();

  // ----- corações colecionáveis (ficam em trechos retos do caminho certo) -----
  POSICOES_CORACOES.forEach(function (fracao, indiceItem) {
    var trecho = Math.round(fracao * (pontosCelulas.length - 1));
    trecho = Math.max(0, Math.min(pontosCelulas.length - 2, trecho));

    var a = pontosCelulas[trecho];
    var b = pontosCelulas[trecho + 1];
    var x = (a.x + b.x) / 2;
    var y = (a.y + b.y) / 2;

    var g = document.createElementNS(svgNS, 'g');
    g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');

    var u = document.createElementNS(svgNS, 'use');
    u.setAttribute('href', '#coracao');
    u.setAttribute('x', -7.5);
    u.setAttribute('y', -7.5);
    u.setAttribute('width', 15);
    u.setAttribute('height', 15);
    u.setAttribute('fill', '#ffb3c1');

    // grupo interno para a animação não brigar com o translate
    var interno = document.createElementNS(svgNS, 'g');
    interno.setAttribute('class', 'item-coracao');
    interno.style.animationDelay = (indiceItem * 0.5) + 's';
    interno.appendChild(u);
    g.appendChild(interno);
    camadaItens.appendChild(g);

    itens.push({ x: x, y: y, elemento: interno, coletado: false, indice: indiceItem });
  });

  // ----- brilhos -----
  function reduzirMovimento() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function brilhos(x, y, quantidade, alcance) {
    if (reduzirMovimento()) return;
    var g = document.createElementNS(svgNS, 'g');
    g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');

    for (var i = 0; i < quantidade; i++) {
      var estrela = document.createElementNS(svgNS, 'path');
      var angulo = (i / quantidade) * Math.PI * 2 + Math.random() * 0.6;
      var distancia = alcance * (0.6 + Math.random() * 0.6);
      estrela.setAttribute('d', ESTRELA);
      estrela.setAttribute('class', 'brilho');
      estrela.style.setProperty('--dx', (Math.cos(angulo) * distancia) + 'px');
      estrela.style.setProperty('--dy', (Math.sin(angulo) * distancia) + 'px');
      estrela.style.animationDelay = (Math.random() * 0.25) + 's';
      g.appendChild(estrela);
    }

    camadaBrilhos.appendChild(g);
    setTimeout(function () {
      if (g.parentNode) g.parentNode.removeChild(g);
    }, 1600);
  }

  function soltarCoracoes() {
    if (reduzirMovimento()) return;
    for (var i = 0; i < 18; i++) {
      var c = document.createElement('span');
      c.className = 'coracao-flutuante';
      c.textContent = '\u2764';
      c.style.left = (Math.random() * 100) + '%';
      c.style.fontSize = (14 + Math.random() * 22) + 'px';
      c.style.animationDelay = (1 + Math.random() * 1.4) + 's';
      areaCoracoes.appendChild(c);
    }
    setTimeout(function () { areaCoracoes.innerHTML = ''; }, 6000);
  }

  // ----- notificação -----
  function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.classList.add('visivel');
    clearTimeout(tempoAviso);
    tempoAviso = setTimeout(function () { aviso.classList.remove('visivel'); }, 4200);
  }

  function atualizarContador() {
    var total = itens.filter(function (it) { return it.coletado; }).length;
    contador.textContent = 'Corações encontrados: ' + total + ' de ' + itens.length;
  }

  function coletar(item) {
    item.coletado = true;                       // cada coração só vale uma vez
    item.elemento.classList.add('coletado');
    brilhos(item.x, item.y, 8, 26);
    mostrarAviso(MENSAGENS_CAMINHO[item.indice] || '');
    atualizarContador();
  }

  // ----- movimento livre -----
  function atualizar() {
    jogador.style.left = (cx / LARGURA * 100) + '%';
    jogador.style.top = (cy / ALTURA * 100) + '%';

    itens.forEach(function (item) {
      if (!item.coletado && Math.hypot(cx - item.x, cy - item.y) <= RAIO_COLETA) coletar(item);
    });

    if (!concluido && Math.hypot(cx - pontoGrande.x, cy - pontoGrande.y) <= RAIO_CHEGADA) concluir();
  }

  // Anda em passos curtos até o alvo; se bater numa parede, desliza por ela
  function moverPara(alvoX, alvoY) {
    var dx = alvoX - cx;
    var dy = alvoY - cy;
    var distancia = Math.hypot(dx, dy);
    if (distancia < 0.1) return;

    var passos = Math.min(400, Math.ceil(distancia / PASSO_MOVIMENTO));
    var sx = dx / passos;
    var sy = dy / passos;

    for (var i = 0; i < passos; i++) {
      if (!bate(cx + sx, cy + sy)) { cx += sx; cy += sy; }
      else if (sx !== 0 && !bate(cx + sx, cy)) { cx += sx; }
      else if (sy !== 0 && !bate(cx, cy + sy)) { cy += sy; }
      else break;
    }
    atualizar();
  }

  function concluir() {
    concluido = true;
    jogador.classList.remove('arrastando');
    aviso.classList.remove('visivel');

    // o CSS cuida do resto: o labirinto escurece e a mensagem aparece por cima
    secao.classList.add('completo');
    mensagemFinal.setAttribute('aria-hidden', 'false');

    brilhos(pontoGrande.x, pontoGrande.y, 24, 70);
    soltarCoracoes();
    botaoRecomecar.textContent = 'Percorrer de novo';
  }

  function recomecar() {
    concluido = false;
    secao.classList.remove('completo');
    mensagemFinal.setAttribute('aria-hidden', 'true');
    areaCoracoes.innerHTML = '';
    aviso.classList.remove('visivel');
    botaoRecomecar.textContent = 'Recomeçar';
    jogador.classList.add('dica');

    itens.forEach(function (item) {
      item.coletado = false;
      item.elemento.classList.remove('coletado');
    });
    atualizarContador();

    cx = pontoInicial.x;
    cy = pontoInicial.y;
    atualizar();
  }

  // ----- arrastar com mouse ou toque -----
  var ativo = false;
  var idPonteiro = null;
  var deslocX = 0;
  var deslocY = 0;

  function pontoNoCampo(clientX, clientY) {
    var r = campo.getBoundingClientRect();
    return {
      x: (clientX - r.left) / r.width * LARGURA,
      y: (clientY - r.top) / r.height * ALTURA
    };
  }

  jogador.addEventListener('pointerdown', function (e) {
    if (concluido) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    var p = pontoNoCampo(e.clientX, e.clientY);
    deslocX = p.x - cx;   // mantém o ponto onde você segurou o coração
    deslocY = p.y - cy;
    ativo = true;
    idPonteiro = e.pointerId;
    jogador.setPointerCapture(e.pointerId);
    jogador.classList.add('arrastando');
    jogador.classList.remove('dica');
    e.preventDefault();
  });

  jogador.addEventListener('pointermove', function (e) {
    if (!ativo || e.pointerId !== idPonteiro) return;
    var p = pontoNoCampo(e.clientX, e.clientY);
    moverPara(p.x - deslocX, p.y - deslocY);
  });

  function soltar(e) {
    if (!ativo || e.pointerId !== idPonteiro) return;
    ativo = false;
    jogador.classList.remove('arrastando');
  }

  jogador.addEventListener('pointerup', soltar);
  jogador.addEventListener('pointercancel', soltar);

  // Teclado: as setas movem o coração
  jogador.addEventListener('keydown', function (e) {
    if (concluido) return;
    var passo = 6;
    var movimentos = {
      ArrowRight: [passo, 0], ArrowLeft: [-passo, 0],
      ArrowDown: [0, passo], ArrowUp: [0, -passo]
    };
    var m = movimentos[e.key];
    if (!m) return;
    jogador.classList.remove('dica');
    moverPara(cx + m[0], cy + m[1]);
    e.preventDefault();
  });

  botaoRecomecar.addEventListener('click', recomecar);

  recomecar();
})();

// ===== Raspadinha =====
// Escreva aqui as suas mensagens. Cada vez que uma raspadinha começa, uma delas é
// sorteada. Pode adicionar, trocar ou remover linhas (texto entre aspas, separado por vírgula).
var MENSAGENS_RASPADINHA = [
  "Eu te amo ❤",
  "Vale abraço 🤗",
  "Com você, a vida é muito melhor ❤",
  "Ter você na minha vida é a melhor coisa que me aconteceu ❤",
  "Vale beijo 😘",
  "EU TE AMO ❤",
  "Vale MEGA ABRAÇO 🤗🤗🤗"
];

(function () {
  var TAMANHO_PINCEL = 32;           // largura do traço de raspar (em pixels da tela)
  var PERCENTUAL_PARA_REVELAR = 0.45; // quanto precisa estar raspado (0 a 1) para revelar tudo

  var secao = document.getElementById('raspadinha');
  var janela = document.getElementById('rasp-janela');
  var canvas = document.getElementById('rasp-canvas');
  var ctx = canvas.getContext('2d', { willReadFrequently: true });
  var mensagem = document.getElementById('rasp-mensagem');
  var dica = document.getElementById('rasp-dica');
  var areaFaiscas = document.getElementById('rasp-faiscas');
  var areaCoracoes = document.getElementById('rasp-coracoes');
  var botaoOutra = document.getElementById('rasp-outra');

  var largura = 0;           // tamanho da camada, em pixels da tela
  var altura = 0;
  var escala = 1;            // nitidez em telas de alta densidade
  var revelada = false;
  var raspando = false;
  var idPonteiro = null;
  var ultimo = null;
  var temporizadorMedicao = null;
  var ultimaFaisca = 0;
  var ultimaMensagem = -1;

  function reduzirMovimento() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // ----- mensagem sorteada -----
  function sortearMensagem() {
    var lista = MENSAGENS_RASPADINHA;
    if (lista.length === 0) return '';
    var i;
    do {
      i = Math.floor(Math.random() * lista.length);
    } while (lista.length > 1 && i === ultimaMensagem);   // não repete a anterior
    ultimaMensagem = i;
    return lista[i];
  }

  // ----- desenho da camada de raspar (rosa metálico) -----
  function desenharCamada() {
    var w = largura;
    var h = altura;
    var i;

    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // base metálica
    var base = ctx.createLinearGradient(0, 0, w, h);
    base.addColorStop(0, '#f2bfcc');
    base.addColorStop(0.22, '#fde9ee');
    base.addColorStop(0.45, '#e8a2b6');
    base.addColorStop(0.7, '#fbe0e7');
    base.addColorStop(1, '#d9879f');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // granulado, como a tinta de uma raspadinha de verdade
    var graos = Math.min(5000, Math.floor(w * h / 22));
    for (i = 0; i < graos; i++) {
      ctx.fillStyle = Math.random() < 0.5
        ? 'rgba(255, 255, 255, ' + (0.08 + Math.random() * 0.18) + ')'
        : 'rgba(120, 40, 70, ' + (0.04 + Math.random() * 0.08) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6);
    }

    // padrão delicado de corações
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var linha = 0;
    for (var y = 16; y < h; y += 28) {
      for (var x = (linha % 2 ? 15 : 0) + 15; x < w; x += 30) {
        ctx.fillText('\u2665', x, y);
      }
      linha++;
    }

    // faixa de brilho diagonal
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(-0.55);
    var brilho = ctx.createLinearGradient(0, -34, 0, 34);
    brilho.addColorStop(0, 'rgba(255, 255, 255, 0)');
    brilho.addColorStop(0.5, 'rgba(255, 255, 255, 0.5)');
    brilho.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = brilho;
    ctx.fillRect(-w, -34, w * 2, 68);
    ctx.restore();

    // texto no centro
    ctx.fillStyle = 'rgba(122, 36, 66, 0.78)';
    ctx.font = 'italic 600 ' + Math.round(Math.min(30, w / 11)) + 'px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Raspe aqui', w / 2, h / 2 - 8);
    ctx.font = '18px Georgia, serif';
    ctx.fillText('\u2665', w / 2, h / 2 + 18);

    // bordinha de brilho
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
  }

  // Ajusta o tamanho do canvas à janela e redesenha a camada
  function prepararCamada() {
    var r = janela.getBoundingClientRect();
    largura = Math.round(r.width);
    altura = Math.round(r.height);
    escala = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(largura * escala);
    canvas.height = Math.round(altura * escala);
    desenharCamada();
  }

  // ----- começar / recomeçar -----
  function iniciar() {
    revelada = false;
    raspando = false;
    clearTimeout(temporizadorMedicao);
    temporizadorMedicao = null;
    secao.classList.remove('revelada');
    areaCoracoes.innerHTML = '';
    areaFaiscas.innerHTML = '';
    dica.textContent = 'Raspe aqui para descobrir sua surpresa';

    mensagem.textContent = sortearMensagem();   // o texto muda o tamanho da janela, então vem antes
    prepararCamada();
  }

  // ----- raspar -----
  function riscar(a, b) {
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = TAMANHO_PINCEL;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x + 0.01, b.y);
    ctx.stroke();
  }

  function pontoNoCanvas(e) {
    var r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // Pequenas faíscas saindo do ponto raspado
  function faiscar(p) {
    if (reduzirMovimento()) return;
    var agora = Date.now();
    if (agora - ultimaFaisca < 70) return;
    ultimaFaisca = agora;

    var s = document.createElement('span');
    var simbolos = ['\u2726', '\u2665', '\u2726'];
    var cores = ['#ffffff', '#ff8fa6', '#e3b98a'];
    s.className = 'rasp-faisca';
    s.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    s.style.color = cores[Math.floor(Math.random() * cores.length)];
    s.style.left = p.x + 'px';
    s.style.top = p.y + 'px';
    s.style.setProperty('--dx', ((Math.random() - 0.5) * 46) + 'px');
    s.style.setProperty('--dy', (-10 - Math.random() * 34) + 'px');
    areaFaiscas.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 900);
  }

  // Quanto da camada já foi raspado (de 0 a 1)?
  function medirRaspado() {
    var dados = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    var passo = Math.max(4, Math.round(6 * escala));
    var total = 0;
    var limpos = 0;
    for (var y = 0; y < canvas.height; y += passo) {
      for (var x = 0; x < canvas.width; x += passo) {
        total++;
        if (dados[(y * canvas.width + x) * 4 + 3] < 30) limpos++;
      }
    }
    return total === 0 ? 0 : limpos / total;
  }

  function verificar() {
    temporizadorMedicao = null;
    if (!revelada && medirRaspado() >= PERCENTUAL_PARA_REVELAR) revelar();
  }

  function agendarVerificacao() {
    if (temporizadorMedicao === null) temporizadorMedicao = setTimeout(verificar, 160);
  }

  // ----- revelação -----
  function soltarCoracoes() {
    if (reduzirMovimento()) return;
    for (var i = 0; i < 18; i++) {
      var c = document.createElement('span');
      c.className = 'coracao-flutuante';
      c.textContent = '\u2764';
      c.style.left = (Math.random() * 100) + '%';
      c.style.fontSize = (14 + Math.random() * 22) + 'px';
      c.style.animationDelay = (Math.random() * 1.2) + 's';
      areaCoracoes.appendChild(c);
    }
    setTimeout(function () { areaCoracoes.innerHTML = ''; }, 5000);
  }

  function revelar() {
    if (revelada) return;
    revelada = true;
    raspando = false;
    clearTimeout(temporizadorMedicao);
    temporizadorMedicao = null;

    // o CSS cuida do resto: a camada some suavemente e a mensagem ganha um realce
    secao.classList.add('revelada');
    dica.textContent = 'Surpresa revelada \u2764\uFE0F';
    soltarCoracoes();
  }

  // ----- mouse e toque -----
  canvas.addEventListener('pointerdown', function (e) {
    if (revelada) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    raspando = true;
    idPonteiro = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    ultimo = pontoNoCanvas(e);
    riscar(ultimo, ultimo);
    faiscar(ultimo);
    e.preventDefault();
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!raspando || e.pointerId !== idPonteiro) return;

    // usa todos os pontos intermediários do gesto, para o traço ficar suave
    var eventos = (e.getCoalescedEvents && e.getCoalescedEvents()) || [];
    if (eventos.length === 0) eventos = [e];

    for (var i = 0; i < eventos.length; i++) {
      var p = pontoNoCanvas(eventos[i]);
      riscar(ultimo, p);
      ultimo = p;
    }
    faiscar(ultimo);
    agendarVerificacao();
    e.preventDefault();
  });

  function soltar(e) {
    if (!raspando || e.pointerId !== idPonteiro) return;
    raspando = false;
    if (temporizadorMedicao !== null) { clearTimeout(temporizadorMedicao); temporizadorMedicao = null; }
    if (!revelada && medirRaspado() >= PERCENTUAL_PARA_REVELAR) revelar();
  }

  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', soltar);

  // Teclado: Enter ou espaço revelam de uma vez
  canvas.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      revelar();
    }
  });

  botaoOutra.addEventListener('click', iniciar);

  // Se a largura da tela mudar (por exemplo, girar o celular), a camada é refeita
  var larguraAnterior = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === larguraAnterior) return;   // ignora só a barra do navegador
    larguraAnterior = window.innerWidth;
    if (!revelada) prepararCamada();
  });

  // Redesenha o texto da camada quando a fonte do site terminar de carregar
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (!revelada && !ultimo) prepararCamada();
    });
  }

  iniciar();
})();

// ===== Contador: tudo começou em... =====
// DATA E HORA DA PRIMEIRA MENSAGEM — é aqui que você troca pela data real.
// Formato: "AAAA-MM-DDTHH:MM:SS-03:00"  (ano-mês-dia, "T", hora:minuto:segundo e o fuso de Brasília)
// Exemplo: 14 de fevereiro de 2026, às 21:35:10  ->  "2026-02-14T21:35:10-03:00"
var DATA_PRIMEIRA_MENSAGEM = "2024-09-29T21:54:00-03:00";

// Fuso usado só para mostrar a data escrita na tela. Só mude se a data acima não for no horário de Brasília.
var FUSO_HORARIO_EXIBICAO = "America/Sao_Paulo";

(function () {
  var inicio = new Date(DATA_PRIMEIRA_MENSAGEM);
  var valido = !isNaN(inicio.getTime());

  var elData = document.getElementById('contador-data');
  var elementos = {
    dias: document.getElementById('contador-dias'),
    horas: document.getElementById('contador-horas'),
    minutos: document.getElementById('contador-minutos'),
    segundos: document.getElementById('contador-segundos')
  };
  var anterior = {};

  function doisDigitos(n) { return n < 10 ? '0' + n : String(n); }

  // Data escrita por extenso, por exemplo: "1 de janeiro de 2026 às 00:00"
  function formatarData(data) {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        timeZone: FUSO_HORARIO_EXIBICAO,
        dateStyle: 'long',
        timeStyle: 'short'
      }).format(data);
    } catch (erro) {
      return data.toLocaleString('pt-BR');
    }
  }

  function mostrar(nome, texto) {
    var el = elementos[nome];
    if (anterior[nome] === texto) return;
    el.textContent = texto;
    if (anterior[nome] !== undefined) {          // anima só quando o número muda
      el.classList.remove('troca');
      void el.offsetWidth;
      el.classList.add('troca');
    }
    anterior[nome] = texto;
  }

  function atualizar() {
    if (!valido) {
      mostrar('dias', '--');
      mostrar('horas', '--');
      mostrar('minutos', '--');
      mostrar('segundos', '--');
      return;
    }

    // diferença entre agora e o início, em segundos (nunca negativa)
    var total = Math.max(0, Math.floor((Date.now() - inicio.getTime()) / 1000));

    var dias = Math.floor(total / 86400);
    var horas = Math.floor((total % 86400) / 3600);
    var minutos = Math.floor((total % 3600) / 60);
    var segundos = total % 60;

    mostrar('dias', String(dias));
    mostrar('horas', doisDigitos(horas));
    mostrar('minutos', doisDigitos(minutos));
    mostrar('segundos', doisDigitos(segundos));
  }

  // Atualiza sempre no começo de cada segundo, sem acumular atraso
  function ciclo() {
    atualizar();
    setTimeout(ciclo, 1000 - (Date.now() % 1000) + 5);
  }

  // Ao voltar para a aba (ou desbloquear o celular), atualiza na hora
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) atualizar();
  });

  elData.textContent = valido
    ? formatarData(inicio)
    : 'Defina a data em DATA_PRIMEIRA_MENSAGEM';

  ciclo();
})();

// ===== Painel de login =====
// >>> TROQUE AQUI: usuário, senha e a página que abre quando ela acertar <<<
var LOGIN_USUARIO = "larissa";     // usuário correto (não diferencia maiúsculas de minúsculas)
var LOGIN_SENHA = "1209";        // senha correta (diferencia maiúsculas de minúsculas)
var LOGIN_PAGINA_DESTINO = "pagina-secreta.html";   // arquivo que será aberto (na mesma pasta deste index.html)

// Atenção: quem abrir o código-fonte do site consegue ver o usuário e a senha acima.
// Para um presente isso é uma brincadeira de segredo, mas não é segurança de verdade.

(function () {
  var secao = document.getElementById('login');
  var cartao = document.getElementById('login-cartao');
  var formulario = document.getElementById('login-form');
  var campoUsuario = document.getElementById('login-usuario');
  var campoSenha = document.getElementById('login-senha');
  var botaoMostrar = document.getElementById('login-mostrar');
  var botaoEntrar = document.getElementById('login-entrar');
  var mensagem = document.getElementById('login-mensagem');
  var areaCoracoes = document.getElementById('login-coracoes');

  var liberado = false;
  var temporizadorRedirecionar = null;

  // Ignora espaços nas pontas e maiúsculas/minúsculas (usado só no usuário)
  function normalizar(texto) {
    return String(texto).trim().toLowerCase();
  }

  function mostrarMensagem(texto, ok) {
    mensagem.textContent = texto;
    mensagem.classList.toggle('ok', !!ok);
  }

  function marcarInvalido(invalido) {
    campoUsuario.classList.toggle('invalido', invalido);
    campoSenha.classList.toggle('invalido', invalido);
  }

  // ----- mostrar / ocultar senha -----
  botaoMostrar.addEventListener('click', function () {
    var visivel = campoSenha.type === 'text';
    campoSenha.type = visivel ? 'password' : 'text';
    botaoMostrar.textContent = visivel ? 'Mostrar' : 'Ocultar';
    botaoMostrar.setAttribute('aria-pressed', visivel ? 'false' : 'true');
    campoSenha.focus();
  });

  // Some com o erro assim que ela volta a digitar
  function limparErro() {
    if (liberado) return;
    marcarInvalido(false);
    mostrarMensagem('', false);
  }
  campoUsuario.addEventListener('input', limparErro);
  campoSenha.addEventListener('input', limparErro);

  // ----- erro -----
  function falhar() {
    marcarInvalido(true);
    mostrarMensagem('Usuário ou senha incorretos. Tente de novo \u2764\uFE0F', false);
    campoSenha.value = '';

    cartao.classList.remove('tremer');
    void cartao.offsetWidth;          // reinicia a animação
    cartao.classList.add('tremer');

    campoSenha.focus();
  }

  // ----- acerto -----
  function soltarCoracoes() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (var i = 0; i < 18; i++) {
      var c = document.createElement('span');
      c.className = 'coracao-flutuante';
      c.textContent = '\u2764';
      c.style.left = (Math.random() * 100) + '%';
      c.style.fontSize = (14 + Math.random() * 22) + 'px';
      c.style.animationDelay = (Math.random() * 1.2) + 's';
      areaCoracoes.appendChild(c);
    }
    setTimeout(function () { areaCoracoes.innerHTML = ''; }, 5000);
  }

  function liberar() {
    liberado = true;
    marcarInvalido(false);
    secao.classList.add('aberto');
    mostrarMensagem('Porta aberta! Levando você até a surpresa \u2764\uFE0F', true);

    campoUsuario.disabled = true;
    campoSenha.disabled = true;
    botaoEntrar.disabled = true;
    botaoMostrar.disabled = true;

    soltarCoracoes();

    // dá um tempinho para ela ver a animação antes de trocar de página
    temporizadorRedirecionar = setTimeout(function () {
      window.location.href = LOGIN_PAGINA_DESTINO;
    }, 1600);
  }

  // ----- envio do formulário (botão "Entrar" ou tecla Enter) -----
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    if (liberado) return;

    var usuarioCerto = normalizar(campoUsuario.value) === normalizar(LOGIN_USUARIO);
    var senhaCerta = campoSenha.value === LOGIN_SENHA;

    if (usuarioCerto && senhaCerta) liberar();
    else falhar();
  });

  // Se ela voltar para esta página pelo botão "voltar" do navegador, o painel recomeça limpo
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    clearTimeout(temporizadorRedirecionar);
    liberado = false;
    secao.classList.remove('aberto');
    areaCoracoes.innerHTML = '';
    formulario.reset();
    campoUsuario.disabled = false;
    campoSenha.disabled = false;
    botaoEntrar.disabled = false;
    botaoMostrar.disabled = false;
    campoSenha.type = 'password';
    botaoMostrar.textContent = 'Mostrar';
    botaoMostrar.setAttribute('aria-pressed', 'false');
    marcarInvalido(false);
    mostrarMensagem('', false);
  });
})();
