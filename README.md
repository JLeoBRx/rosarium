# Rosarium

Santo Rosário instalável como aplicativo (PWA), com acesso offline.

- Orações em **português**, **latim** e **pronúncia** do latim eclesiástico (mesmo dicionário do Vita Orationis).
- Pai Nosso, Ave Maria, Glória e as demais orações ficam recolhidas: toque no título para abrir o texto.
- **Contador** de Ave Marias (1 a 3 no início, 1 a 10 em cada dezena), para rezar sem o terço nas mãos.
- Cada mistério traz a **intenção de abertura** e um cartão **Para meditar**: uma das 10 perguntas de reflexão, sorteada; o botão "Outra pergunta" mostra a próxima sem repetir até passar pelas dez. Os textos estão em `js/meditacoes.js`.
- Uma **pintura** para cada mistério, mostrada inteira na tela.
- O ponto em que você parou fica guardado no aparelho. Ao reabrir, o app pergunta se quer **continuar** ou **reiniciar**.
- O app abre no **Rosário completo** (os 20 mistérios: gozosos, luminosos, dolorosos e gloriosos). As abas Gozosos, Luminosos, Dolorosos e Gloriosos mostram só um grupo (terço); a contagem é a mesma nos dois modos. O pontinho vermelho marca o grupo do dia (seg/sáb gozosos, ter/sex dolorosos, qua/dom gloriosos, qui luminosos).

## Publicar (GitHub Pages)

Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.

## Instalar no celular

Abra o site no navegador:

- **Android (Chrome):** menu ⋮ → *Instalar app* / *Adicionar à tela inicial*
- **iPhone (Safari):** botão Compartilhar → *Adicionar à Tela de Início*

## Atualizar

Depois de mudar qualquer arquivo, aumente a versão em `sw.js` (`rosarium-v4` → `v5`) para o app instalado baixar a atualização.

## Estrutura

- `js/meditacoes.js`: intenções e perguntas de cada mistério
- `js/dados.js`: textos das orações e os 20 mistérios (com a pintura de cada um)
- `js/pronuncia.js`: dicionário de pronúncia (só as palavras do Rosário)
- `js/app.js`: tela, contador e salvamento (`localStorage`)
- `img/`: as 20 pinturas, reduzidas para o celular (WebP)
- `docs/referencias-obras.txt`: título, artista, data, acervo e fonte de cada obra

## Imagens

Todas as pinturas estão em domínio público (fonte: Wikimedia Commons). Os dados de cada obra estão em `docs/referencias-obras.txt`.
