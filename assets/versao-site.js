// A janela da versão do site (prévia rev134, v5.1.0). Pedidos do autor de 10/12/2026 (as falas literais estão em
// tools/janela-versao/falas-do-autor.md, no privado):
//  - a pílula da versão fica acima de "Sena JG", com um balão de moldura transparente e cantos ovais, em negrito, com
//    letra robótica futurista (02h32);
//  - ao clicar, o balão vem caminhando devagar para o centro, numa metamorfose, e se expande até 90% da tela, na
//    vertical e na horizontal, como o quadro da senha do laboratório, sem abaixar o painel (02h37, 02h44);
//  - dentro: a versão e a rev, "Sena JG", "Tecnologia em favor da compreensão da filosofia e vivência da espiritualidade
//    para um novo milênio", "Mantenha contato" e o e-mail em dourado (o clique abre o mailto), e o botão de mensagem
//    (02h37, 02h44);
//  - o fundo: azul cósmico; o JGS com o mármore verde (o vídeo do logotipo), com metade da janela, ricocheteando
//    calmamente nas bordas; na frente dele, cubos de metal azul, realistas, sem linhas nas arestas, refletindo vários
//    ambientes só na matiz azul, cada um girando devagar num eixo diferente (02h37, 02h44);
//  - sem placa gráfica: um quadro parado dessa animação no fundo (02h44);
//  - a música: Satie, Gymnopédie n.º 1 (escolha do autor de 10/12/2026, 14h24), com o crédito discreto;
//  - OK fecha calmamente, do mesmo jeito que abriu; ESC também fecha (02h37, 02h44).
// O formulário da mensagem (Formspree) entra quando o autor mandar o endereço dele: até lá, o botão Mensagem não aparece.
(function () {
  'use strict';
  var eu = document.currentScript;
  var cfg = eu ? eu.dataset : {};
  var lang = (document.documentElement.lang || 'pt').slice(0, 2);
  var T = {
    pt: { lema: 'Tecnologia em favor da compreensão da filosofia e vivência da espiritualidade para um novo milênio', contato: 'Mantenha contato', msg: 'Mensagem', ok: 'OK', abrir: 'Abrir a janela da versão do site', fechar: 'Fechar', voltar: 'Voltar', musica: 'Música: Erik Satie, Gymnopédie n.º 1 (CC0, via Wikimedia Commons)' },
    en: { lema: 'Technology in favor of understanding the philosophy and living the spirituality of a new millennium', contato: 'Keep in touch', msg: 'Message', ok: 'OK', abrir: 'Open the website version window', fechar: 'Close', voltar: 'Back', musica: 'Music: Erik Satie, Gymnopédie No. 1 (CC0, via Wikimedia Commons)' },
    it: { lema: 'Tecnologia a favore della comprensione della filosofia e del vissuto della spiritualità per un nuovo millennio', contato: 'Restiamo in contatto', msg: 'Messaggio', ok: 'OK', abrir: 'Apri la finestra della versione del sito', fechar: 'Chiudi', voltar: 'Indietro', musica: 'Musica: Erik Satie, Gymnopédie n. 1 (CC0, via Wikimedia Commons)' }
  }[lang] || null;
  if (!T) T = { lema: '', contato: '', msg: '', ok: 'OK', abrir: '', fechar: '', musica: '' };

  var DUR = 1500; // como o quadro da senha do laboratório: 1,5 s para abrir e 1,5 s para fechar
  var pilula = document.querySelector('.versao-pilula');
  if (!pilula) return;
  pilula.setAttribute('aria-haspopup', 'dialog');
  pilula.title = T.abrir;

  var aberta = null;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function abre() {
    if (aberta) return;
    var r = pilula.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var jan = el('div', 'vs-janela'); jan.setAttribute('role', 'dialog'); jan.setAttribute('aria-modal', 'true');
    jan.setAttribute('aria-label', pilula.textContent.trim());
    var fundo = el('div', 'vs-escuro');
    var caixa = el('div', 'vs-caixa');
    var ceu = el('div', 'vs-ceu');
    var jgs = el('video', 'vs-jgs'); jgs.muted = true; jgs.loop = true; jgs.playsInline = true; jgs.setAttribute('aria-hidden', 'true');
    if (cfg.webm) { var s1 = document.createElement('source'); s1.src = cfg.webm; s1.type = 'video/webm'; jgs.appendChild(s1); }
    if (cfg.mp4) { var s2 = document.createElement('source'); s2.src = cfg.mp4; s2.type = 'video/mp4'; jgs.appendChild(s2); }
    var tela = el('canvas', 'vs-cubos'); tela.setAttribute('aria-hidden', 'true');
    var parado = el('div', 'vs-parado'); parado.setAttribute('aria-hidden', 'true');
    var frente = el('div', 'vs-frente');
    frente.appendChild(el('p', 'vs-versao', pilula.dataset.versao || pilula.textContent.trim()));
    frente.appendChild(el('h2', 'vs-nome', 'Sena JG'));
    frente.appendChild(el('p', 'vs-lema', T.lema));
    var cont = el('div', 'vs-contato');
    cont.appendChild(el('p', 'vs-contato-t', T.contato));
    if (cfg.email) {
      var a = el('a', 'vs-email', cfg.email); a.href = 'mailto:' + cfg.email; cont.appendChild(a);
    }
    frente.appendChild(cont);
    var bot = el('div', 'vs-botoes');
    // o botão Mensagem (desde a prévia rev135): abre, dentro da janela, o formulário do assets/mensagem.js (nome, e-mail
    // opcional e mensagem), com a origem "janela da versão" e a página de onde a janela foi aberta
    if (window.SenaMsg && window.SenaMsg.textos) {
      var bm = el('button', 'vs-botao vs-msg', T.msg); bm.type = 'button'; bot.appendChild(bm);
      bm.addEventListener('click', function () {
        if (!frente.querySelector('.msg-form')) {
          var fm = window.SenaMsg.cria('completo', 'janela da versão – ' + location.hostname + location.pathname, function () {
            frente.classList.remove('com-msg'); frente.scrollTop = 0; bm.hidden = false; bm.focus({ preventScroll: true });   // Cancelar: volta à janela, do começo
          });
          fm.classList.add('vs-form'); frente.insertBefore(fm, bot);
        }
        frente.classList.add('com-msg'); bm.hidden = true;
        var c = frente.querySelector('.vs-form [name="nome"]'); if (c) c.focus({ preventScroll: true });
      });
    }
    var bok = el('button', 'vs-botao vs-ok', T.ok); bok.type = 'button'; bot.appendChild(bok);
    frente.appendChild(bot);
    if (cfg.musica) frente.appendChild(el('p', 'vs-credito', T.musica));
    caixa.appendChild(ceu); caixa.appendChild(jgs); caixa.appendChild(parado); caixa.appendChild(tela); caixa.appendChild(frente);
    // o x no canto superior direito, que fecha a janela (o autor, 11/12/2026: "Deveria ter um x-zinho no canto superior direito.")
    // os ícones em SVG, centralizados em qualquer aparelho: o X facetado 3D e a ponta de seta 3D (o marcador do Word, espelhado), escolhidos pelo autor em 11/12/2026
    var SVG_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12 L4 2 L2 4 Z M12 12 L22 4 L20 2 Z" fill="#fff"/><path d="M12 12 L2 4 L2 4 L4 2 Z" fill="#fff"/><path d="M12 12 L2 20 L4 22 Z M12 12 L20 22 L22 20 Z" fill="#8fb3e8"/><path d="M12 12 L4 2 L2 4 Z" fill="#fff"/><path d="M12 12 L4 2 L12 9 L20 2 Z" fill="#fff"/><path d="M12 12 L22 4 L15 12 L22 20 Z" fill="#dbe9ff"/><path d="M12 12 L20 22 L12 15 L4 22 Z" fill="#8fb3e8"/><path d="M12 12 L2 20 L9 12 L2 4 Z" fill="#dbe9ff"/></svg>', SVG_VOLTAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12 L22 3 L16 12 L22 21 Z" fill="#dbe9ff"/><path d="M2 12 L22 3 L16 12 Z" fill="#fff"/><path d="M2 12 L16 12 L22 21 Z" fill="#8fb3e8"/></svg>';
    var bx = el('button', 'vs-fechar', ''); bx.innerHTML = SVG_X; bx.type = 'button'; bx.setAttribute('aria-label', T.fechar); bx.title = T.fechar; caixa.appendChild(bx);
    jan.appendChild(fundo); jan.appendChild(caixa);
    document.body.appendChild(jan);
    document.documentElement.classList.add('vs-sem-rolagem');

    // a metamorfose: a caixa nasce do tamanho e do lugar da pílula e caminha até o centro, crescendo até 90% da tela
    var W = vw * 0.9, H = vh * 0.9, L = vw * 0.05, Tp = vh * 0.05;
    var de = { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: (r.height / 2) + 'px' };
    // em vw e vh: com o zoom do navegador (Ctrl + e Ctrl −) ou a janela mudando de tamanho, a caixa se recalcula e continua
    // centralizada, com 90% da tela (o autor, 11/12/2026)
    var ate = { left: '5vw', top: '5vh', width: '90vw', height: '90vh', borderRadius: 'min(48px, 7.2vh)' };
    Object.assign(caixa.style, ate);
    var anims = [
      caixa.animate([de, ate], { duration: DUR, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }),
      fundo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DUR, fill: 'forwards' }),
      frente.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: DUR, fill: 'forwards' })
    ];

    var audio = null;
    if (cfg.musica) {
      audio = new Audio(); audio.loop = true; audio.preload = 'auto';
      var srcs = [cfg.musica, cfg.musica1].filter(Boolean);
      for (var i = 0; i < srcs.length; i++) { var u = srcs[i].trim(); if (audio.canPlayType(/\.ogg$/.test(u) ? 'audio/ogg' : /\.m4a$/.test(u) ? 'audio/mp4' : 'audio/mpeg')) { audio.src = u; break; } }
      audio.volume = 0; var p = audio.play(); if (p && p.catch) p.catch(function () {});
      var v0 = performance.now();
      (function sobe() { if (!audio) return; var k = Math.min(1, (performance.now() - v0) / 2500); audio.volume = 0.6 * k; if (k < 1) requestAnimationFrame(sobe); })();
    }

    var cubos = Cubos(tela, caixa, cfg.parado ? function () { parado.style.backgroundImage = 'url("' + cfg.parado + '")'; caixa.classList.add('sem-placa'); } : null);
    var quica = Quica(jgs, caixa);
    jgs.play && jgs.play().catch(function () {});

    function tecla(e) {
      if (e.key === 'Escape') {   // com o formulário aberto, o ESC só volta à janela, como o Cancelar (o autor, 11/12/2026)
        e.preventDefault(); var cx = frente.classList.contains('com-msg') && frente.querySelector('.msg-cancelar');
        if (cx) cx.click(); else fecha();
      } else if (e.key === 'Tab') prende(e); }
    function prende(e) {
      var f = jan.querySelectorAll('a[href], button'); if (!f.length) return;
      var pri = f[0], ult = f[f.length - 1];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    }
    document.addEventListener('keydown', tecla, true);
    bok.addEventListener('click', fecha);
    // com o formulário aberto, o x vira o ícone de voltar e faz o mesmo que o ESC e o Cancelar (o autor, 11/12/2026)
    function atualizaX() {
      var m = frente.classList.contains('com-msg');
      bx.innerHTML = m ? SVG_VOLTAR : SVG_X; bx.setAttribute('aria-label', m ? T.voltar : T.fechar); bx.title = m ? T.voltar : T.fechar;
    }
    new MutationObserver(atualizaX).observe(frente, { attributes: true, attributeFilter: ['class'] });
    bx.addEventListener('click', function () {
      var cx = frente.classList.contains('com-msg') && frente.querySelector('.msg-cancelar');
      if (cx) cx.click(); else fecha();
    });
    fundo.addEventListener('click', fecha);
    setTimeout(function () { bok.focus({ preventScroll: true }); }, DUR);

    aberta = { fecha: fecha };
    var fechando = false;
    function fecha() {
      if (fechando) return; fechando = true;
      var r2 = pilula.getBoundingClientRect();
      var volta = { left: r2.left + 'px', top: r2.top + 'px', width: r2.width + 'px', height: r2.height + 'px', borderRadius: (r2.height / 2) + 'px' };
      anims.forEach(function (x) { x.cancel(); });
      var rc = caixa.getBoundingClientRect();
      var agora = { left: rc.left + 'px', top: rc.top + 'px', width: rc.width + 'px', height: rc.height + 'px', borderRadius: getComputedStyle(caixa).borderTopLeftRadius };
      var a1 = caixa.animate([agora, volta], { duration: DUR, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' });
      fundo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR, fill: 'forwards' });
      frente.animate([{ opacity: 1 }, { opacity: 0, offset: 0.45 }, { opacity: 0 }], { duration: DUR, fill: 'forwards' });
      if (audio) { var a0 = audio, vi = a0.volume, t0 = performance.now(); (function desce() { var k = Math.min(1, (performance.now() - t0) / DUR); a0.volume = vi * (1 - k); if (k < 1) requestAnimationFrame(desce); else a0.pause(); })(); audio = null; }
      a1.onfinish = function () {
        cubos.para(); quica.para(); jgs.pause();
        document.removeEventListener('keydown', tecla, true);
        jan.remove(); document.documentElement.classList.remove('vs-sem-rolagem');
        aberta = null; pilula.focus({ preventScroll: true });
      };
    }
  }
  pilula.addEventListener('click', abre);

  // o JGS com o mármore verde: metade da janela, ricocheteando calmamente nas bordas, em diagonal
  function Quica(v, caixa) {
    var x = 0, y = 0, dx = 1, dy = 1, vivo = true, t0 = 0;
    function passo(t) {
      if (!vivo) return;
      var dt = t0 ? Math.min(50, t - t0) : 16; t0 = t;
      var W = caixa.clientWidth, H = caixa.clientHeight;
      // sem cortar nada: o quadro inteiro, na proporção do próprio vídeo (16:9), cabendo em metade da janela
      var ar = (v.videoWidth && v.videoHeight) ? v.videoWidth / v.videoHeight : 16 / 9;
      var w = Math.min(W / 2, (H / 2) * ar), h = w / ar;
      v.style.width = w + 'px'; v.style.height = h + 'px';
      var vel = Math.max(W, H) * 0.035 / 1000; // calmamente: cerca de 3,5% da janela por segundo
      x += dx * vel * dt; y += dy * vel * dt;
      if (x <= 0) { x = 0; dx = 1; } else if (x >= W - w) { x = W - w; dx = -1; }
      if (y <= 0) { y = 0; dy = 1; } else if (y >= H - h) { y = H - h; dy = -1; }
      v.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)';
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
    return { para: function () { vivo = false; } };
  }

  // os cubos de metal azul, em WebGL: faces lisas, sem linhas nas arestas, refletindo um ambiente que muda
  // (céu, horizonte com montanhas, sóis, cidade de luzes), tudo só na matiz azul; cada cubo gira no seu eixo
  function Cubos(tela, caixa, semPlaca) {
    var gl = null;
    try { gl = tela.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); } catch (e) {}
    if (!gl) { if (semPlaca) semPlaca(); return { para: function () {} }; }
    var VS = 'attribute vec3 p; attribute vec3 n; uniform mat4 M, PV; varying vec3 lp, wp;' +
      'void main(){ vec4 w = M * vec4(p,1.0); wp = w.xyz; lp = p; gl_Position = PV * w; }';
    var FS = 'precision highp float; varying vec3 lp, wp; uniform mat4 M; uniform vec3 olho; uniform float amb, tempo;' +
      'float h(vec2 q){ return fract(sin(dot(q, vec2(127.1,311.7))) * 43758.5453); }' +
      'float ru(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }' +
      'float fbm(vec2 q){ float s=0.0, a=0.5; for(int k=0;k<5;k++){ s+=a*ru(q); q*=2.03; a*=0.5; } return s; }' +
      // o ambiente refletido, em luminância (depois vira azul): cada cubo vê uma paisagem diferente (amb)
      'float paisagem(vec3 d){ float az = atan(d.z, d.x) + amb*1.7 + tempo*0.03; float el = d.y;' +
      ' float mont = 0.12 + 0.28*fbm(vec2(az*3.0, amb));' +
      ' float ceu = 0.25 + 0.95*smoothstep(-0.05, 0.9, el) + 0.5*smoothstep(0.02, 0.0, abs(el - mont + 0.15));' +
      ' float nuv = fbm(vec2(az*2.0, el*5.0) + amb*3.1) * smoothstep(0.0, 0.5, el);' +
      ' float sol = pow(max(dot(d, normalize(vec3(cos(amb*2.3), 0.45, sin(amb*2.3)))), 0.0), 220.0) * 6.0;' +
      ' float terra = el < mont - 0.15 ? 1.0 : 0.0;' +
      ' float luzes = step(0.97, h(floor(vec2(az*220.0, el*160.0)))) * step(el, mont - 0.15) * step(-0.6, el) * 1.2;' +
      ' float chao = 0.08 + 0.10*fbm(vec2(az*8.0, el*8.0));' +
      ' return mix(ceu + nuv*0.5, chao + luzes, terra) + sol; }' +
      'void main(){ vec3 a = abs(lp); vec3 nl = sign(lp) * pow(a, vec3(14.0)); vec3 N = normalize(mat3(M) * nl); vec3 V = normalize(olho - wp); vec3 R = reflect(-V, N);' +
      ' float L = paisagem(R);' +
      ' float F = 0.55 + 0.45*pow(1.0 - max(dot(N, V), 0.0), 5.0);' +   // metal: reflete muito, mais ainda de raspão
      ' float luz = max(dot(N, normalize(vec3(0.4, 0.8, 0.6))), 0.0);' +
      ' float e = L*F + 0.08*luz;' +
      // só a matiz azul: a luminância vai do azul-marinho ao azul quase branco, sem puxar para verde nem roxo
      ' vec3 c = mix(vec3(0.01,0.03,0.12), vec3(0.10,0.32,0.95), clamp(e,0.0,1.0));' +
      ' c = mix(c, vec3(0.80,0.90,1.0), clamp(e-1.0, 0.0, 1.0));' +
      ' gl_FragColor = vec4(pow(c, vec3(0.4545)), 1.0); }';
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (semPlaca) semPlaca(); return { para: function () {} }; }
    gl.useProgram(pr);
    // o cubo: 6 faces, cada uma com a sua normal (faces lisas, sem linhas desenhadas nas arestas)
    var F = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]], vb = [];
    F.forEach(function (n) {
      var u = n[0] ? [0,1,0] : [1,0,0], w = [n[1]*u[2]-n[2]*u[1], n[2]*u[0]-n[0]*u[2], n[0]*u[1]-n[1]*u[0]];
      var c = [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
      c.forEach(function (k) { vb.push(n[0]+u[0]*k[0]+w[0]*k[1], n[1]+u[1]*k[0]+w[1]*k[1], n[2]+u[2]*k[0]+w[2]*k[1], n[0], n[1], n[2]); });
    });
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vb), gl.STATIC_DRAW);
    var aP = gl.getAttribLocation(pr, 'p'), aN = gl.getAttribLocation(pr, 'n');
    gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0);
    if (aN >= 0) { gl.enableVertexAttribArray(aN); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12); }
    var uM = gl.getUniformLocation(pr, 'M'), uPV = gl.getUniformLocation(pr, 'PV'), uO = gl.getUniformLocation(pr, 'olho'), uA = gl.getUniformLocation(pr, 'amb'), uT = gl.getUniformLocation(pr, 'tempo');
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    // cada cubo: lugar, tamanho, eixo e velocidade próprios (um no Y, outro na diagonal XZ, os outros em eixos ao acaso)
    var semente = 7; function aleat() { semente = (semente * 16807) % 2147483647; return semente / 2147483647; }
    function norm(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0]/l, v[1]/l, v[2]/l]; }
    var lista = [], N = 9;
    for (var i = 0; i < N; i++) {
      var eixo = i === 0 ? [0,1,0] : i === 1 ? norm([1,0,1]) : norm([aleat()*2-1, aleat()*2-1, aleat()*2-1]);
      lista.push({ x: (aleat()*2-1)*5.2, y: (aleat()*2-1)*2.6, z: -aleat()*6 - 1, s: 0.45 + aleat()*0.55, eixo: eixo,
        vel: (0.12 + aleat()*0.25) * (aleat() < 0.5 ? -1 : 1), fase: aleat()*6.28, amb: aleat()*6.28 });
    }
    function rot(a, t) { var c = Math.cos(t), s = Math.sin(t), k = 1 - c, x = a[0], y = a[1], z = a[2];
      return [c+x*x*k, y*x*k+z*s, z*x*k-y*s, x*y*k-z*s, c+y*y*k, z*y*k+x*s, x*z*k+y*s, y*z*k-x*s, c+z*z*k]; }
    var vivo = true, olho = [0, 0, 9];
    function quadro(t) {
      if (!vivo) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = caixa.clientWidth, H = caixa.clientHeight;
      if (tela.width !== Math.round(W*dpr) || tela.height !== Math.round(H*dpr)) { tela.width = Math.round(W*dpr); tela.height = Math.round(H*dpr); }
      gl.viewport(0, 0, tela.width, tela.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var asp = W / Math.max(1, H), f = 1 / Math.tan(0.42), zn = 0.1, zf = 60;
      var PV = [f/asp,0,0,0, 0,f,0,0, 0,0,(zf+zn)/(zn-zf),-1, 0,0,2*zf*zn/(zn-zf), 0];
      PV[14] += PV[10] * -olho[2]; PV[15] += PV[11] * -olho[2]; // a câmera em z = 9, olhando para -z
      gl.uniformMatrix4fv(uPV, false, PV); gl.uniform3fv(uO, olho); gl.uniform1f(uT, t / 1000);
      var largura = Math.max(1, asp) * 1.0;
      for (var i = 0; i < lista.length; i++) {
        var c = lista[i], R = rot(c.eixo, c.fase + c.vel * t / 1000), s = c.s * Math.min(1, 0.45 + asp * 0.55); // no celular em pé, cubos menores
        gl.uniformMatrix4fv(uM, false, [R[0]*s,R[1]*s,R[2]*s,0, R[3]*s,R[4]*s,R[5]*s,0, R[6]*s,R[7]*s,R[8]*s,0, c.x*largura,c.y,c.z,1]);
        gl.uniform1f(uA, c.amb); gl.drawArrays(gl.TRIANGLES, 0, 36);
      }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
    return { para: function () { vivo = false; } };
  }
})();
