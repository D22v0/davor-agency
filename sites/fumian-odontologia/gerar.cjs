// Gera a página estática, sem dependências de execução.
const { writeFileSync } = require('node:fs');
const { join } = require('node:path');
const c = require('./clinica.cjs');
const { hero, banner, institucional, contato, unidades } = c;
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const tel = numero => numero.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');
const externo = 'target="_blank" rel="noopener noreferrer"';
const vetores = {
  whatsapp: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12.1 1a10.9 10.9 0 0 0-9.5 16.3L1 23l5.9-1.54A10.9 10.9 0 1 0 12.1 1Zm0 1.9a9 9 0 1 1-4.9 16.55l-3.55.93.96-3.48A9 9 0 0 1 12.1 2.9Zm-4 3.83c-.3 0-.65.12-.92.43-.31.34-1.15 1.1-1.15 2.7 0 1.59 1.18 3.12 1.35 3.34.18.23 2.32 3.57 5.65 4.65 2.76.9 3.35.43 3.97.21.63-.22 1.85-1 2.1-1.97.25-.95.25-1.77.17-1.94-.09-.17-.31-.25-.65-.42l-2.34-1.1c-.3-.11-.53-.17-.76.17-.22.33-.86 1.1-1.06 1.33-.2.22-.39.25-.72.08a9 9 0 0 1-2.7-1.68 10 10 0 0 1-1.86-2.32c-.19-.33.02-.52.14-.66.31-.36.61-.7.8-1.06.11-.23.05-.43-.03-.6L9.14 7.3c-.17-.46-.38-.57-.63-.57Z" transform="translate(0 .1)"/>',
  instagram: '<rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.9" cy="6.2" r=".65" fill="currentColor"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  fechar: '<path d="m5 5 14 14M19 5 5 19"/>',
  anterior: '<path d="m15 5-7 7 7 7"/>',
  proximo: '<path d="m9 5 7 7-7 7"/>',
  diagonal: '<path d="M5 19 19 5M5 5h14v14"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  ligar: '<path d="M5 2h3l2.2 5.2L8 9.7a16 16 0 0 0 6.3 6.3l2.5-2.2L22 16v3a3 3 0 0 1-3 3C10 21 3 14 2 5a3 3 0 0 1 3-3Z"/>',
  play: '<path fill="currentColor" stroke="none" d="M6 3v18l15-9Z"/>',
  foto: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 17 6-6 4 4 3-3 7 6"/><circle cx="15" cy="8" r="1"/>',
};
const icon = id => `<svg class="icone" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${vetores[id]}</svg>`;
const wa = (num, msg = contato.mensagem) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const direto = contato.whatsappGeral || (unidades.length === 1 && unidades[0].whatsapp);
const destino = direto ? `href="${wa(direto)}" ${externo}` : 'href="#contato" data-escolher';
const cta = (clara=false) => `<a class="botao avaliar${clara?' clara':''}" ${destino}>${icon('whatsapp')}${esc(contato.cta)}</a>`;
const logo = `<a class="marca" href="#inicio"><img width="307" height="55" src="${c.logo}" alt="${esc(c.nome)}"></a>`;

function cartao(t, index) {
  return `<article class="cartao" role="group" aria-label="${index+1} de ${c.tratamentos.length}">
    <div class="recorte ${t.recorte || ''}"><img src="${t.foto}" width="305" height="204" loading="lazy" alt="${esc(t.alt)}"></div>
    <div class="linha-card"><h3>${esc(t.nome)}</h3><button class="saiba" data-detalhes="${index}" aria-label="Saiba mais sobre ${esc(t.nome)}" aria-haspopup="dialog">Saiba mais ${icon('diagonal')}</button></div>
    <template><p>${esc(t.texto)}</p></template>
  </article>`;
}

function playlist(secao, id) {
  const itens = secao.itens;
  if (!itens.length) return '';
  return `<div class="grade">
    <h2 id="titulo-${id}">${esc(secao.titulo)}</h2>
    <div class="playlist">
      <div class="tela">
        <img loading="lazy" class="fundo" aria-hidden="true" alt="" src="${itens[0].foto}">
        <video playsinline preload="none" controls hidden></video>
        <img class="capa" loading="lazy" src="${itens[0].foto}" alt="">
        <button class="reproduzir" aria-label="Reproduzir vídeo">${icon('play')}</button>
        <button class="ampliar" hidden>Ampliar imagem</button>
        <a class="alternativa" ${externo} hidden>Assistir no Instagram</a>
      </div>
      <div class="lista">
        <div class="lista-topo"><strong>Conteúdos</strong><span>${itens.length} ${itens.length===1?'item':'itens'}</span></div>
        <div class="itens">${itens.map((item,index)=>`
          <button data-video="${item.video || ''}" data-url="${item.url}" aria-pressed="${index===0}">
            <img width="75" height="42" loading="lazy" src="${item.foto}" alt="">
            <span>${esc(item.titulo)}</span>${item.video?`<time>${item.duracao}</time>`:icon('foto')}
          </button>`).join('')}
        </div>
        <a ${externo} href="${itens[0].url}" class="original">${icon('instagram')} Ver no Instagram</a>
      </div>
    </div>${id==='depoimentos'?cta():''}
  </div>`;
}

function unidade(u) {
  return `<div class="unidade">
    <div class="endereco">
      <h2>${esc(u.nome)}</h2>
      <a class="local" href="${esc(u.mapaLink)}" ${externo}><i>${icon('pin')}</i>${esc(u.endereco)}</a>
      <div class="numeros">
        <a href="tel:+${u.telefone}"><i>${icon('ligar')}</i>${tel(u.telefone)}</a>
        <a href="${wa(u.whatsapp)}" ${externo}><i>${icon('whatsapp')}</i>${tel(u.whatsapp)}</a>
      </div>
      <p>${esc(u.horario)}</p>
    </div>
    <div class="mapa">
      <iframe title="Mapa de ${esc(c.nome)} em ${esc(u.nome)}" src="${esc(u.mapaEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <a href="${esc(u.mapaLink)}" ${externo}>${icon('pin')} Abrir Google Maps</a>
    </div>
  </div>`;
}

const fechar = `<button type="button" class="fechar" aria-label="Fechar">${icon('fechar')}</button>`;
const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(c.titulo)}</title>
  <meta name="description" content="${esc(c.descricao)}">
  <meta name="theme-color" content="${c.marca['brand-primary']}">
  <link rel="icon" href="${c.icone}" type="image/svg+xml">
  <link rel="preload" href="assets/inter.woff2" as="font" type="font/woff2" crossorigin>
  <style>:root{${Object.entries(c.marca).map(([k,v])=>'--'+k+':'+v).join(';')}}</style>
  <link rel="stylesheet" href="estilo.css">
  <script src="interacoes.js" defer></script>
</head>
<body id="inicio">
  <a class="pular" href="#conteudo">Ir para o conteúdo</a>
  <header>
    <div class="grade topo">
      ${logo}
      <button class="menu" aria-expanded="false" aria-label="Abrir menu" aria-controls="navegacao">${icon('menu')}${icon('fechar')}</button>
      <nav aria-label="Navegação principal" id="navegacao">${c.navegacao.map(([nome,href],i)=>`<a href="${href}"${i===0?' aria-current="location"':''}>${esc(nome)}</a>`).join('')}</nav>
      <a class="botao cabecalho" href="#contato">${esc(contato.cabecalho)}</a>
    </div>
  </header>
  <main id="conteudo">
    <section class="hero" aria-labelledby="chamada">
      <div class="grade">
        <p class="boas-vindas">${esc(hero.rotulo)}</p>
        <h1 id="chamada">${esc(hero.titulo).replace(esc(hero.destaque),`<em>${esc(hero.destaque)}</em>`)}</h1>
        <p class="resumo">${esc(hero.resumo)}</p>
        ${cta(true)}
      </div>
      <picture class="retrato" style="--foco:${hero.foco}">
        <source media="(min-width:1920px)" srcset="${hero.largo}">
        <source media="(max-width:767px)" srcset="${hero.celular}">
        <img fetchpriority="high" width="941" height="1672" src="${hero.desktop}" alt="${esc(hero.alt)}">
      </picture>
    </section>
    <section class="grade servicos" id="especialidades" aria-labelledby="titulo-servicos">
      <div class="carrossel" role="region" aria-roledescription="carrossel" aria-label="Tratamentos">
        <p class="rotulo">${esc(c.servicos.rotulo)}</p>
        <div class="titulo-servicos">
          <h2 id="titulo-servicos">${esc(c.servicos.titulo)}</h2>
          <div class="controles">
            <span class="contador"></span>
            <button aria-label="Especialidade anterior" aria-controls="cartoes">${icon('anterior')}</button>
            <button aria-label="Próxima especialidade" aria-controls="cartoes">${icon('proximo')}</button>
          </div>
        </div>
        <div class="janela" tabindex="0" aria-label="Use as setas para mudar de especialidade">
          <div class="trilho" id="cartoes">${c.tratamentos.map(cartao).join('')}</div>
        </div>
      </div>
      <aside class="banner">
        <picture><source media="(max-width:767px)" srcset="${banner.celular}"><img loading="lazy" src="${banner.foto}" alt="${esc(banner.alt)}"></picture>
        <h2>${esc(banner.titulo)}</h2>
        <ul>${banner.complementares.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        ${cta(true)}
      </aside>
    </section>
    <section id="blog" class="colecao" aria-labelledby="titulo-blog">${playlist(c.blog,'blog')}</section>
    <section id="quem" class="grade sobre" aria-labelledby="titulo-sobre">
      <img loading="lazy" src="${institucional.midia}" width="653" height="500" alt="${esc(institucional.alt)}">
      <div>
        <p class="rotulo">${esc(institucional.rotulo)}</p>
        <h2 id="titulo-sobre">${esc(institucional.titulo)}</h2>
        ${institucional.paragrafos.map(p=>`<p>${esc(p)}</p>`).join('')}
        ${cta()}
      </div>
    </section>
    <section id="depoimentos" class="colecao" aria-labelledby="titulo-depoimentos">${playlist(c.depoimentos,'depoimentos')}</section>
    <section id="contato" aria-labelledby="titulo-contato">
      <div class="grade contato">
        <div><h2 id="titulo-contato">${esc(contato.titulo)}</h2><p>${esc(contato.instrucao)}</p></div>
        <form method="post" data-endpoint="${esc(contato.endpoint || '')}" data-mensagem="${esc(contato.mensagem)}">
          <label>Nome completo <b>*</b><input name="nome" required autocomplete="name" placeholder="Digite seu nome" maxlength="100" minlength="2"></label>
          <label>E-mail <b>*</b><input name="email" type="email" required autocomplete="email" placeholder="Digite seu e-mail" maxlength="180"></label>
          <label>WhatsApp com DDD <b>*</b><input name="telefone" type="tel" required inputmode="tel" autocomplete="tel-national" placeholder="(00) 00000-0000" maxlength="19"></label>
          <label>Unidade <b>*</b><select name="unidade" required>${unidades.length>1?'<option value="">Selecione a unidade</option>':''}${unidades.map(u=>`<option value="${u.id}" data-whatsapp="${u.whatsapp}">${esc(u.nome)}</option>`).join('')}</select></label>
          <label class="inteiro">Mensagem<textarea name="mensagem" maxlength="600" placeholder="Se preferir, indique o melhor dia e horário para contato"></textarea></label>
          <div class="inteiro envio">
            <button class="botao clara" type="submit">${contato.endpoint?'Enviar solicitação':icon('whatsapp')+'Continuar no WhatsApp'}</button>
            <p role="status"></p>
          </div>
        </form>
      </div>
    </section>
    <section class="unidades" id="localizacao" aria-label="Localização"><div class="grade">${unidades.map(unidade).join('')}</div></section>
  </main>
  <footer class="grade rodape">
    ${logo}
    <p>© ${new Date().getFullYear()} ${esc(c.nome)}<br>Todos os direitos reservados.</p>
    <p>${esc(c.responsavel)}<br>${esc(c.registro)}</p>
    ${c.creditoRodape?`<a href="${c.creditoRodape.url}" ${externo}>${esc(c.creditoRodape.texto)}</a>`:''}
    <a class="social" href="${c.instagram}" ${externo}>${icon('instagram')} ${c.instagram.split('/').filter(Boolean).pop()}</a>
  </footer>
  <a class="flutuante" aria-label="Falar pelo WhatsApp" ${destino}>${icon('whatsapp')}</a>
  <dialog id="detalhes" aria-labelledby="titulo-tratamento">${fechar}<div class="detalhe"></div><h2 id="titulo-tratamento"></h2><div class="explicacao"></div>${cta()}</dialog>
  <dialog id="imagem" aria-label="Publicação ampliada">${fechar}<img alt=""></dialog>
  <dialog id="escolha" aria-labelledby="titulo-escolha">${fechar}<h2 id="titulo-escolha">Escolha a unidade</h2>${unidades.map(u=>`<a class="botao" ${externo} href="${wa(u.whatsapp)}">${icon('whatsapp')}${esc(u.nome)}</a>`).join('')}</dialog>
</body>
</html>`;
writeFileSync(join(__dirname, 'dist', 'index.html'), html);
