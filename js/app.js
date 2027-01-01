(function () {
  "use strict";

  const conteudo = document.getElementById("conteudo");
  const abas = document.getElementById("conjuntos");
  const modal = document.getElementById("modal");
  const CHAVE = "rosarium:estado";
  const VERSAO_SITE = "3";

  /* ---------- utilidades ---------- */
  function esc(t) {
    return t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function linhas(t) { return esc(t).replace(/\n/g, "<br>"); }
  // R forte (início de palavra e RR): vibrante, destacado em negrito e sublinhado
  function rForte(h) {
    return h
      .replace(/([rR])-([rR])/g, '<b class="rf">$1</b>-<b class="rf">$2</b>')
      .replace(/(^|[\s‿(“">])([rR])(?![^<]*<\/b>)/g, '$1<b class="rf">$2</b>');
  }
  function pronuncia(t) {
    // as sílabas ficam guardadas com hífen nos dados, mas não aparecem na leitura
    return rForte(linhas(t)).replace(/-/g, "")
      .replace(/‿/g, '<span class="liga" aria-hidden="true">‿</span>');
  }

  /* ---------- pronúncia montada pelo dicionário (js/pronuncia.js) ---------- */
  let MODO = "editor";
  try { MODO = localStorage.getItem("rosarium:pronuncia") === "collins" ? "collins" : "editor"; } catch (e) {}
  const PALAVRA = /[A-Za-zÀ-ÿæœÆŒ]+/g;
  function formaDe(w) {
    const e = PRONUNCIA[w.toLowerCase()];
    if (!e) return w;                       // palavra fora do dicionário: mostra o latim
    return (MODO === "collins" && e.collins) || e.editor;
  }
  function montaPr(v) {
    if (v.pr) return v.pr;
    const liga = new Set(v.liga || []);
    let out = "", ult = 0, n = 0;
    for (const m of v.la.matchAll(PALAVRA)) {
      let entre = v.la.slice(ult, m.index);
      if (n > 0 && liga.has(n - 1) && /^[ \t]+$/.test(entre)) entre = "‿";
      out += entre + formaDe(m[0]);
      ult = m.index + m[0].length; n++;
    }
    return out + v.la.slice(ult);
  }

  const REG = [];   // versos desenhados, para remontar a pronúncia ao trocar Editor/Collins
  function verso(v) {
    return `
      <div class="verso" data-v="${REG.push(v) - 1}">
        <p class="pt">${linhas(v.pt)}</p>
        <p class="la" lang="la">${linhas(v.la)}</p>
        <p class="pr">${pronuncia(montaPr(v))}</p>
      </div>`;
  }

  // oração recolhida; clicar no título abre o texto completo ali mesmo
  function oracao(id, vezes) {
    const o = ORACOES[id];
    return `<details class="mostra">
      <summary>${esc(o.titulo)}${vezes ? ` <span class="vezes">(${vezes})</span>` : ""}</summary>
      <div class="mostra-corpo">${o.versos.map(verso).join("")}</div>
    </details>`;
  }

  /* ---------- estado guardado no aparelho ---------- */
  const CONJ = Object.fromEntries(CONJUNTOS.map(c => [c.id, c]));
  const DO_DIA = { 0: "gloriosos", 1: "gozosos", 2: "dolorosos", 3: "gloriosos", 4: "luminosos", 5: "dolorosos", 6: "gozosos" };
  function sugeridoHoje() { return DO_DIA[new Date().getDay()]; }

  function vazio(conjunto) {
    const c = {};
    CONJUNTOS.forEach(x => { c[x.id] = [0, 0, 0, 0, 0]; });
    return { conjunto: conjunto || "completo", inicio: 0, c };
  }
  const limita = (n, max) => Math.max(0, Math.min(max, Number.isFinite(+n) ? Math.floor(+n) : 0));
  function carrega() {
    try {
      const s = JSON.parse(localStorage.getItem(CHAVE));
      if (s && (CONJ[s.conjunto] || s.conjunto === "completo") && s.c) {
        const e = vazio(s.conjunto);
        e.inicio = limita(s.inicio, 3);
        CONJUNTOS.forEach(x => {
          const a = s.c[x.id];
          if (Array.isArray(a)) e.c[x.id] = [0, 1, 2, 3, 4].map(i => limita(a[i], 10));
        });
        return e;
      }
    } catch (e) {}
    return vazio();
  }
  let estado = carrega();
  function salva() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
  }
  function temProgresso() {
    return estado.inicio > 0 || Object.values(estado.c).some(a => a.some(n => n > 0));
  }

  const alvoDe = k => (k === "inicio" ? 3 : 10);
  function valor(k) {
    if (k === "inicio") return estado.inicio;
    const [g, i] = k.split(":");
    return estado.c[g][+i];
  }
  function grava(k, n) {
    if (k === "inicio") estado.inicio = n;
    else { const [g, i] = k.split(":"); estado.c[g][+i] = n; }
    salva();
  }

  // lista dos mistérios mostrados: só um grupo (terço) ou os quatro (Rosário completo)
  function blocos() {
    const grupos = estado.conjunto === "completo" ? CONJUNTOS : [CONJ[estado.conjunto]];
    const out = [];
    grupos.forEach(c => c.misterios.forEach((m, i) => out.push({ c, m, i, id: `m-${c.id}-${i}` })));
    return out;
  }
  const nomeDoModo = () => (estado.conjunto === "completo" ? "no Rosário completo" : "nos Mistérios " + CONJ[estado.conjunto].nome);

  // onde a pessoa parou (primeira Ave Maria ainda incompleta)
  function posicao() {
    if (estado.inicio < 3) return { id: "inicio", texto: `Início, Ave Maria ${estado.inicio}/3` };
    for (const b of blocos()) {
      const n = estado.c[b.c.id][b.i];
      if (n < 10) return { id: b.id, texto: `${b.m.ordem}, Ave Maria ${n}/10` };
    }
    return { id: "fim", texto: "Salve Rainha (encerramento)" };
  }

  /* ---------- perguntas de reflexão: sorteio sem repetir até passar pelas 10 ---------- */
  const SACOLA = {};   // id do mistério -> índices ainda não sorteados
  const ULTIMA = {};   // id do mistério -> última pergunta mostrada
  function sorteia(id, total) {
    let s = SACOLA[id];
    if (!s || !s.length) {
      s = Array.from({ length: total }, (_, i) => i);
      for (let i = s.length - 1; i > 0; i--) {            // embaralha
        const j = Math.floor(Math.random() * (i + 1));
        [s[i], s[j]] = [s[j], s[i]];
      }
      if (s.length > 1 && s[s.length - 1] === ULTIMA[id]) s.unshift(s.pop());   // não repete a última
      SACOLA[id] = s;
    }
    ULTIMA[id] = s.pop();
    return ULTIMA[id];
  }
  function reflexaoHTML(id, med) {
    const n = sorteia(id, med.pontos.length);
    return `<div class="reflexao" data-m="${id}">
      <p class="reflexao-rot">Para meditar <span class="reflexao-n">${n + 1}/${med.pontos.length}</span></p>
      <p class="pergunta" aria-live="polite">${esc(med.pontos[n])}</p>
      <button type="button" class="outra">Outra pergunta ↻</button>
      <details class="todas"><summary>Ver as ${med.pontos.length} perguntas</summary>
        <ol>${med.pontos.map(t => `<li>${esc(t)}</li>`).join("")}</ol>
      </details>
    </div>`;
  }

  /* ---------- montagem da página ---------- */
  function contador(k, rotulo, textoProximo, idProximo) {
    const alvo = alvoDe(k);
    const contas = Array.from({ length: alvo }, (_, j) =>
      `<button type="button" class="conta-n" data-n="${j + 1}" aria-label="Marcar ${j + 1}">${j + 1}</button>`).join("");
    return `<div class="contador" data-k="${k}" data-alvo="${alvo}" data-prox="${idProximo}">
      <div class="contas">${contas}</div>
      <div class="ctl">
        <button type="button" class="desfaz" aria-label="Desfazer a última">−</button>
        <button type="button" class="conta"><span class="n">0</span><span class="de">de ${alvo}</span><span class="rot">${rotulo}</span></button>
      </div>
      <button type="button" class="proximo" hidden>${textoProximo}</button>
    </div>`;
  }

  function inicioHTML() {
    return `<section class="bloco" id="inicio">
      <h2 class="secao">Início<span lang="la">Initium</span></h2>
      ${oracao("sinal-da-cruz")}
      ${oracao("credo")}
      ${oracao("pai-nosso")}
      ${oracao("ave-maria", "3x")}
      <p class="nota">Pela fé, pela esperança e pela caridade.</p>
      ${contador("inicio", "Ave Maria", "Ir ao 1º mistério ›", blocos()[0].id)}
      ${oracao("gloria")}
    </section>`;
  }

  function misterioHTML(b, ultimo, proximoId) {
    const { c, m, i } = b;
    const med = (typeof MEDITACOES !== "undefined" && MEDITACOES[c.id]) ? MEDITACOES[c.id][i] : null;
    return `<article class="misterio" id="${b.id}">
      <h2 class="secao ordem">${esc(m.ordem)}</h2>
      <p class="titulo">${esc(m.titulo)}</p>
      <figure class="arte">
        <img src="${m.imagem}" alt="${esc(m.obra)}, ${esc(m.artista)}" decoding="async" loading="lazy">
        <figcaption><b>${esc(m.obra)}</b> · ${esc(m.artista)}, ${esc(m.data)}</figcaption>
      </figure>
      ${med ? `<p class="intencao">${esc(med.intencao)}</p>` : ""}
      ${oracao("pai-nosso")}
      ${oracao("ave-maria", "10x")}
      ${med ? reflexaoHTML(b.id, med) : ""}
      ${contador(c.id + ":" + i, "Ave Maria", ultimo ? "Ir à Salve Rainha ›" : "Próximo mistério ›", proximoId)}
      ${oracao("gloria")}
      ${oracao("o-meu-jesus")}
    </article>`;
  }

  function fimHTML() {
    return `<section class="bloco misterio" id="fim">
      <h2 class="secao">Encerramento<span lang="la">Conclusio</span></h2>
      ${oracao("salve-rainha")}
      <p class="concluido" id="concluido" hidden>Você concluiu as dezenas deste Rosário.</p>
    </section>`;
  }

  function render() {
    REG.length = 0;
    const lista = blocos();
    let html = inicioHTML();
    lista.forEach((b, n) => {
      if (estado.conjunto === "completo" && b.i === 0)
        html += `<h2 class="grupo">Mistérios ${esc(b.c.nome)}<span lang="la">${esc(b.c.latim || "")}</span></h2>`;
      const ultimo = n === lista.length - 1;
      html += misterioHTML(b, ultimo, ultimo ? "fim" : lista[n + 1].id);
    });
    conteudo.innerHTML = html + fimHTML();
    conteudo.querySelectorAll(".contador").forEach(atualiza);
    atualizaFim();
    abas.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x.dataset.id === estado.conjunto));
  }

  function atualiza(box) {
    const k = box.dataset.k, alvo = +box.dataset.alvo, n = valor(k);
    box.querySelectorAll(".conta-n").forEach((b, j) => b.classList.toggle("cheia", j < n));
    box.querySelector(".n").textContent = n;
    box.classList.toggle("completo", n >= alvo);
    box.querySelector(".proximo").hidden = n < alvo;
    box.querySelector(".conta").setAttribute("aria-label", `Ave Maria: ${n} de ${alvo}. Toque para marcar a próxima.`);
  }
  function atualizaFim() {
    const fim = document.getElementById("concluido");
    if (fim) fim.hidden = !(estado.inicio >= 3 && blocos().every(b => estado.c[b.c.id][b.i] >= 10));
  }

  /* ---------- abas dos mistérios ---------- */
  abas.innerHTML = `<button type="button" role="tab" data-id="completo" aria-selected="false">Completo</button>` + CONJUNTOS.map(c =>
    `<button type="button" role="tab" data-id="${c.id}" aria-selected="false">${c.nome}${c.id === sugeridoHoje() ? '<i class="hoje" title="Sugerido para hoje"></i>' : ""}</button>`).join("");
  abas.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.id === estado.conjunto) return;
    estado.conjunto = b.dataset.id;
    salva();
    render();
    window.scrollTo(0, 0);
  });

  /* ---------- toques no contador ---------- */
  function vibra() { try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }
  conteudo.addEventListener("click", e => {
    const outra = e.target.closest(".outra");
    if (outra) {
      const card = outra.closest(".reflexao");
      const b = blocos().find(x => x.id === card.dataset.m);
      const med = b && MEDITACOES[b.c.id][b.i];
      if (!med) return;
      const n = sorteia(b.id, med.pontos.length);
      card.querySelector(".pergunta").textContent = med.pontos[n];
      card.querySelector(".reflexao-n").textContent = `${n + 1}/${med.pontos.length}`;
      return;
    }
    const box = e.target.closest(".contador");
    if (!box) return;
    const k = box.dataset.k, alvo = +box.dataset.alvo;
    let n = valor(k);
    const bola = e.target.closest(".conta-n");
    if (e.target.closest(".proximo")) {
      const destino = document.getElementById(box.dataset.prox);
      if (destino) destino.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } else if (e.target.closest(".conta")) {
      if (n >= alvo) return;
      n++; vibra();
    } else if (e.target.closest(".desfaz")) {
      if (n <= 0) return;
      n--;
    } else if (bola) {
      const m = +bola.dataset.n;
      n = m === n ? m - 1 : m;   // tocar na última marcada desmarca
      vibra();
    } else return;
    grava(k, n);
    atualiza(box);
    atualizaFim();
  });

  /* ---------- janela de pergunta ---------- */
  function fecha() { modal.hidden = true; modal.innerHTML = ""; }
  function pergunta(titulo, texto, botoes) {
    modal.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-t">
      <h2 id="modal-t">${esc(titulo)}</h2><p>${esc(texto)}</p><div class="modal-btns"></div></div>`;
    const caixa = modal.querySelector(".modal-btns");
    botoes.forEach(b => {
      const el = document.createElement("button");
      el.type = "button";
      el.textContent = b.rotulo;
      if (b.primario) el.className = "primario";
      el.addEventListener("click", () => { fecha(); if (b.acao) b.acao(); });
      caixa.appendChild(el);
    });
    modal.hidden = false;
    (caixa.querySelector(".primario") || caixa.querySelector("button")).focus();
  }

  function reinicia(manterConjunto) {
    estado = vazio(manterConjunto ? estado.conjunto : undefined);
    salva();
    render();
    window.scrollTo(0, 0);
  }
  document.getElementById("reiniciar").addEventListener("click", () => {
    pergunta("Reiniciar o Rosário?", "Todas as contagens voltam a zero.", [
      { rotulo: "Cancelar" },
      { rotulo: "Reiniciar", primario: true, acao: () => reinicia(true) }
    ]);
  });

  // ao abrir o app com um Rosário em andamento: continuar ou reiniciar
  function perguntaAoAbrir() {
    if (!temProgresso()) return;
    const p = posicao();
    pergunta("Continuar o Rosário?",
      `Você parou ${nomeDoModo()}: ${p.texto}.`, [
        { rotulo: "Reiniciar", acao: () => reinicia(false) },
        { rotulo: "Continuar", primario: true, acao: () => {
            const alvo = document.getElementById(p.id);
            if (alvo) alvo.scrollIntoView({ block: "start" });
          } }
      ]);
  }

  /* ---------- versão da pronúncia: Editor / Collins ---------- */
  const botaoModo = document.getElementById("modo");
  function mostraModo() {
    botaoModo.textContent = MODO === "collins" ? "Collins" : "Editor";
    botaoModo.classList.toggle("ativo", MODO === "collins");
  }
  botaoModo.addEventListener("click", () => {
    MODO = MODO === "collins" ? "editor" : "collins";
    try { localStorage.setItem("rosarium:pronuncia", MODO); } catch (e) {}
    mostraModo();
    document.querySelectorAll(".verso[data-v]").forEach(el => {
      const v = REG[+el.dataset.v], pr = el.querySelector(".pr");
      if (v && pr) pr.innerHTML = pronuncia(montaPr(v));
    });
  });
  mostraModo();

  /* ---------- tamanho da letra (guardado no aparelho) ---------- */
  const raiz = document.documentElement;
  let tam = 1.15;
  try { tam = parseFloat(localStorage.getItem("rosarium:tam")) || tam; } catch (e) {}
  function aplicaTam() {
    raiz.style.setProperty("--tam", tam + "rem");
    try { localStorage.setItem("rosarium:tam", tam); } catch (e) {}
  }
  document.getElementById("menor").onclick = () => { tam = Math.max(.85, +(tam - .1).toFixed(2)); aplicaTam(); };
  document.getElementById("maior").onclick = () => { tam = Math.min(2, +(tam + .1).toFixed(2)); aplicaTam(); };
  aplicaTam();

  /* ---------- início ---------- */
  render();
  perguntaAoAbrir();
  const elVersao = document.getElementById("versao");
  if (elVersao) elVersao.textContent = "versão " + VERSAO_SITE;

  /* ---------- modo offline ---------- */
  if ("serviceWorker" in navigator) {
    const tinhaControle = !!navigator.serviceWorker.controller;
    let recarregou = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (tinhaControle && !recarregou) { recarregou = true; location.reload(); }
    });
    window.addEventListener("load", () => {
      // pede ao aparelho para não apagar os arquivos guardados (uso sem internet)
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then(r => r.update()).catch(() => {});
    });
    // ao voltar para o app (celular), procura atualização
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible")
        navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {});
    });
  }
})();
