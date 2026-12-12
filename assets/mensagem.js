// As mensagens dos visitantes para o autor (prévia rev135, depois da v5.1.0). Pedidos do autor de 10/12/2026 (as falas
// literais estão em tools/janela-versao/falas-do-autor.md, no privado):
//  - um formulário só no Formspree (https://formspree.io/f/mdezaqjk), com o envio feito por este script nosso, sem a
//    biblioteca deles ("Eu não vou usar a biblioteca dele, então a gente faz do nosso jeito.");
//  - o campo escondido "origem" diz de qual caixa do site a mensagem veio;
//  - o e-mail do visitante é opcional (no Formspree, "Email, not required"); vazio, ele nem é enviado; preenchido, vira
//    o "Responder para" da mensagem que chega ao autor;
//  - o visitante não sai do site: a resposta aparece na própria caixa. Sem JavaScript, o formulário continua funcionando
//    pelo action e pelo method="POST" (aí, o Formspree mostra a página dele).
// Também usado pela janela da versão (assets/versao-site.js), pelo window.SenaMsg.cria.
(function () {
  'use strict';
  var lang = (document.documentElement.lang || 'pt').slice(0, 2);
  var T = {
    pt: { nome: 'Seu nome', email: 'Seu e-mail (opcional)', msg: 'Mensagem', enviar: 'Enviar mensagem', cancelar: 'Cancelar', enviando: 'Enviando…',
          ok: 'Mensagem enviada. Gratidão!', erro: 'Não foi possível enviar agora. Tente de novo em instantes.', vazia: 'Escreva a mensagem antes de enviar.' },
    en: { nome: 'Your name', email: 'Your e-mail (optional)', msg: 'Message', enviar: 'Send message', cancelar: 'Cancel', enviando: 'Sending…',
          ok: 'Message sent. Thank you!', erro: 'It was not possible to send right now. Please try again shortly.', vazia: 'Please write the message before sending.' },
    it: { nome: 'Il tuo nome', email: 'La tua e-mail (facoltativa)', msg: 'Messaggio', enviar: 'Invia messaggio', cancelar: 'Annulla', enviando: 'Invio in corso…',
          ok: 'Messaggio inviato. Grazie!', erro: 'Non è stato possibile inviare ora. Riprova tra poco.', vazia: 'Scrivi il messaggio prima di inviarlo.' }
  }[lang] || null;
  var ENDERECO = 'https://formspree.io/f/mdezaqjk';

  // Abaixo de 360 px de largura, o botão Voltar dobrado (a.chip[data-voltar]) fica com 170% em vez de 200%: sem isso, o
  // "Indietro" da página Chi sono estourava 1 px a tela de 320 px (o verificador, disparo 6, 11/12/2026). Aprovado pelo
  // autor na prévia rev145 do laboratório, em 12/12/2026; acima de 360 px, nada muda.
  var CSS = '.msg-quadro{box-sizing:border-box;max-width:40rem;margin:2.2rem auto 1rem;width:calc(100% - 2rem);padding:1.4rem 1.3rem 1.2rem;border:1.5px solid rgba(143,211,255,.55);border-radius:22px;background:rgba(4,12,44,.62);box-shadow:0 0 22px rgba(60,140,255,.25);text-align:left}' +
    '.msg-quadro h2::before,.msg-quadro h2::after{display:none!important}.msg-quadro h2{margin:0 0 1rem;font:700 clamp(1.05rem,2.6vw,1.35rem)/1.3 Orbitron,Arial,sans-serif;letter-spacing:.04em;color:#8fd3ff;text-align:center!important;display:block;width:100%}' +
    '.msg-form{display:flex;flex-direction:column;gap:.75rem;margin:0}' +
    '.msg-form label{display:flex;flex-direction:column;gap:.3rem;font:600 .9rem/1.3 Raleway,Arial,sans-serif;color:#d6ecff}' +
    '.msg-form input,.msg-form textarea{box-sizing:border-box;width:100%;padding:.65rem .8rem;border:1px solid rgba(143,211,255,.45);border-radius:12px;background:rgba(0,4,20,.7);color:#fff;font:16px/1.4 Raleway,Arial,sans-serif}' +
    '.msg-form textarea{min-height:8rem;resize:vertical}' +
    '.msg-form input:focus,.msg-form textarea:focus{outline:none;border-color:#8fd3ff;box-shadow:0 0 10px rgba(143,211,255,.6)}' +
    '.msg-form button{align-self:flex-end;min-width:7rem;padding:.6em 1.5em;border:1.5px solid #8fd3ff;border-radius:999px;background:rgba(10,40,120,.75);color:#e8f2ff;font:700 .95rem Orbitron,Arial,sans-serif;letter-spacing:.08em;cursor:pointer}' +
    '.msg-form button:hover,.msg-form button:focus-visible{background:rgba(40,100,230,.85);outline:none;box-shadow:0 0 14px #8fd3ff}' +
    '.msg-botoes{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;width:100%;max-width:30rem;margin:0 auto}.msg-botoes button{align-self:auto;width:100%;min-width:0}.msg-form button.msg-cancelar{background:rgba(255,255,255,.06)}' +
    '.msg-form button[disabled]{opacity:.6;cursor:wait}' +
    '.msg-linha{display:flex;gap:.6rem;align-items:flex-end}.msg-linha label{flex:1}' +
    '.msg-estado{min-height:1.2em;margin:0;font:600 .95rem/1.4 Raleway,Arial,sans-serif;color:#f1c03b}.msg-estado.erro{color:#ffb4c4}' +
    '.msg-rodape{max-width:60rem;margin:0 auto;padding:1.6rem 1rem 2.5rem;text-align:center}.msg-chip{margin:0 .35rem .5rem}a.chip[data-voltar]{font-size:200%;padding:1rem 2rem;border-width:2px}@media (max-width:359px){a.chip[data-voltar]{font-size:170%;padding:.85rem 1.5rem}}a.chip[data-voltar] .seta{width:2.625cap;height:1.75cap;vertical-align:-0.375cap;margin-right:.45em;overflow:visible}.msg-rodape .seta{width:2.625cap;height:1.75cap;vertical-align:-0.375cap;margin-right:.45em;overflow:visible}.rodape .chip{margin:0 .35rem .5rem}' +
    '.msg-form{position:relative}.msg-oculto{position:absolute!important;left:0;top:0;width:1px!important;height:1px;padding:0!important;border:0!important;opacity:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;pointer-events:none}' +
    '@media (max-width:480px){.msg-linha{flex-direction:column;align-items:stretch}.msg-form button{align-self:stretch}}';
  if (!document.getElementById('msg-estilo')) { var st = document.createElement('style'); st.id = 'msg-estilo'; st.textContent = CSS; document.head.appendChild(st); }

  function liga(form) {
    if (!T || form.dataset.ligado) return; form.dataset.ligado = '1';
    var estado = form.querySelector('.msg-estado'), botao = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var texto = form.querySelector('[name="mensagem"]');
      if (!texto.value.trim()) { estado.className = 'msg-estado erro'; estado.textContent = T.vazia; texto.focus(); return; }
      var dados = new FormData(form);
      if (!String(dados.get('email') || '').trim()) dados.delete('email');   // o e-mail é opcional: vazio, não vai
      if (!String(dados.get('nome') || '').trim()) dados.delete('nome');
      // as informações de origem, no final do e-mail (decisão do autor de 10/12/2026: todas, menos o IP, que não é colhido)
      var agora = new Date(), fuso = '';
      try { fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (x) {}
      var dh = agora.getFullYear() + '-' + String(agora.getMonth() + 1).padStart(2, '0') + '-' + String(agora.getDate()).padStart(2, '0') + ' ' +
        String(agora.getHours()).padStart(2, '0') + ':' + String(agora.getMinutes()).padStart(2, '0') + ':' + String(agora.getSeconds()).padStart(2, '0');
      var off = -agora.getTimezoneOffset(), sinal = off >= 0 ? '+' : '−';
      off = Math.abs(off);
      var nome = document.title.replace(/^Sena JG — /, '').replace(/ — Sena JG$/, '');
      dados.append('origem_pagina', location.href + (nome ? ' (' + nome + ')' : ''));   // o endereço e, entre parênteses, o nome da página
      dados.append('origem_data_hora', dh + ' (UTC' + sinal + Math.floor(off / 60) + (off % 60 ? ':' + String(off % 60).padStart(2, '0') : '') + (fuso ? ', ' + fuso : '') + ')');
      dados.append('origem_idioma', (navigator.languages && navigator.languages.length ? navigator.languages.join(', ') : navigator.language) || '');
      dados.append('origem_navegador_e_sistema', navigator.userAgent || '');
      dados.append('origem_tela', (screen.width + ' × ' + screen.height) + ' (janela ' + window.innerWidth + ' × ' + window.innerHeight + ', densidade ' + (window.devicePixelRatio || 1) + ')');
      dados.append('origem_chegou_de', document.referrer || '(não informado pelo navegador)');
      botao.disabled = true; estado.className = 'msg-estado'; estado.textContent = T.enviando;
      var lab = /^lab\./.test(location.hostname);   // no laboratório, o envio é simulado: não gasta envios do Formspree (pedido do autor, 11/12/2026)
      (lab ? new Promise(function (ok) { setTimeout(function () { ok({ ok: true, json: function () { return Promise.resolve({ ok: true }); } }); }, 600); })
           : fetch(form.action || ENDERECO, { method: 'POST', body: dados, headers: { Accept: 'application/json' } }))
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok !== false; }); })
        .then(function (ok) {
          botao.disabled = false;
          if (ok) { form.reset(); estado.className = 'msg-estado'; estado.textContent = T.ok + (lab ? ' (laboratório: nada foi enviado)' : ''); }
          else { estado.className = 'msg-estado erro'; estado.textContent = T.erro; }
        })
        .catch(function () { botao.disabled = false; estado.className = 'msg-estado erro'; estado.textContent = T.erro; });
    });
  }

  // monta um formulário (para a janela da versão): variante 'completo' (nome, e-mail, mensagem) ou 'curto' (mensagem, e-mail)
  function cria(variante, origem, cancelar) {
    var f = document.createElement('form');
    f.className = 'msg-form'; f.action = ENDERECO; f.method = 'POST'; f.dataset.variante = variante;
    var h = '<input type="hidden" name="origem" value=""><input type="text" name="_gotcha" class="msg-oculto" tabindex="-1" autocomplete="off" aria-hidden="true">';
    if (variante === 'completo') h += '<label>' + T.nome + '<input type="text" name="nome" autocomplete="name" maxlength="120"></label>';
    var em = '<label>' + T.email + '<input type="email" name="email" autocomplete="email" maxlength="200"></label>';
    if (variante === 'completo') h += em;
    h += '<label>' + T.msg + '<textarea name="mensagem" required maxlength="5000"></textarea></label>';
    var bt = cancelar ? '<div class="msg-botoes"><button type="button" class="msg-cancelar">' + T.cancelar + '</button><button type="submit">' + T.enviar + '</button></div>' : '<button type="submit">' + T.enviar + '</button>';
    h += variante === 'curto' ? '<div class="msg-linha">' + em + bt + '</div>' : bt;
    h += '<p class="msg-estado" role="status" aria-live="polite"></p>';
    f.innerHTML = h; f.querySelector('[name="origem"]').value = origem;
    if (cancelar) f.querySelector('.msg-cancelar').addEventListener('click', function () { f.reset(); f.querySelector('.msg-estado').textContent = ''; cancelar(); });
    liga(f); return f;
  }

  // o Voltar do rodapé: volta à página anterior, se ela é do próprio site; senão, vai à inicial (o href)
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-voltar]'); if (!a) return;
    var r = document.referrer;
    try { if (r && new URL(r).host === location.host && history.length > 1) { ev.preventDefault(); history.back(); } } catch (x) {}
  });
  // sem para onde voltar (na própria página inicial, sem página anterior do site), o Voltar não aparece
  (function () {
    var r = document.referrer, doSite = false;
    try { doSite = !!r && new URL(r).host === location.host; } catch (x) {}
    document.querySelectorAll('a[data-voltar]').forEach(function (a) {
      if (!doSite && new URL(a.href, location.href).pathname === location.pathname) a.hidden = true;
    });
  })();
  window.SenaMsg = { liga: liga, cria: cria, textos: T };
  function inicia() { document.querySelectorAll('form.msg-form').forEach(liga); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
