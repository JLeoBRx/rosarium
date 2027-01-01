// Ao mudar qualquer arquivo do site, aumente a versão abaixo
// para que o aplicativo instalado baixe a atualização.
const VERSAO = "rosarium-v4";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/dados.js",
  "./js/meditacoes.js",
  "./js/pronuncia.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./img/gozosos-1.webp",
  "./img/gozosos-2.webp",
  "./img/gozosos-3.webp",
  "./img/gozosos-4.webp",
  "./img/gozosos-5.webp",
  "./img/luminosos-1.webp",
  "./img/luminosos-2.webp",
  "./img/luminosos-3.webp",
  "./img/luminosos-4.webp",
  "./img/luminosos-5.webp",
  "./img/dolorosos-1.webp",
  "./img/dolorosos-2.webp",
  "./img/dolorosos-3.webp",
  "./img/dolorosos-4.webp",
  "./img/dolorosos-5.webp",
  "./img/gloriosos-1.webp",
  "./img/gloriosos-2.webp",
  "./img/gloriosos-3.webp",
  "./img/gloriosos-4.webp",
  "./img/gloriosos-5.webp"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(chaves =>
      Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Rede primeiro (para pegar atualizações), mas com limite de espera:
// se a rede falhar OU demorar mais de 2 segundos (sinal fraco, Wi-Fi sem internet),
// abre na hora o que está guardado no aparelho. A resposta da rede, se chegar
// depois, só atualiza o que está guardado.
const ESPERA = 2000;

function guardado(req) {
  return caches.match(req, { ignoreSearch: true }).then(r =>
    r || (req.mode === "navigate"
      ? caches.match("./").then(x => x || caches.match("./index.html"))
      : undefined));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  const daRede = fetch(req.mode === "navigate"
      ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" })
      : new Request(req, { cache: "no-cache" }))
    .then(r => {
      if (r && r.ok && !r.redirected) {
        const copia = r.clone();
        caches.open(VERSAO).then(c => c.put(req, copia));
      }
      return r;
    });

  e.respondWith(new Promise(resolve => {
    let pronto = false;
    const usa = r => { if (!pronto && r) { pronto = true; resolve(r); return true; } return false; };
    const doCache = () => guardado(req).then(r => r);
    const relogio = setTimeout(() => doCache().then(usa), ESPERA);
    daRede
      .then(r => { clearTimeout(relogio); if (r.ok || r.status === 304) usa(r); else doCache().then(c => usa(c) || usa(r)); })
      .catch(() => { clearTimeout(relogio); doCache().then(c => usa(c) || usa(Response.error())); });
  }));
  e.waitUntil(daRede.catch(() => {}));
});
