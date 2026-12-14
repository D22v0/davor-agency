'use strict';
const buscar = (seletor, raiz = document) => raiz.querySelector(seletor);
const todos = (seletor, raiz = document) => Array.from(raiz.querySelectorAll(seletor));

function navegacao() {
  const menu = buscar('.menu');
  const links = todos('nav a');
  const sessoes = links.filter(a => a.getAttribute('href').startsWith('#'));
  function expandir(aberto) {
    menu.setAttribute('aria-expanded', aberto);
    menu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }
  menu.onclick = () => expandir(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', evento => {
    if (!menu.contains(evento.target)) expandir(false);
  });
  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      expandir(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.menu,nav')) expandir(false);
  });
  matchMedia('(max-width: 1024px)').onchange = () => expandir(false);
  function destacar() {
    const atual = sessoes.filter(a => buscar(a.hash)?.getBoundingClientRect().top <= innerHeight * .3).pop();
    links.forEach(a => a === atual ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll', destacar, {passive:true});
  destacar();
}

function carrossel() {
  const area = buscar('.carrossel');
  const janela = buscar('.janela',area);
  const trilho = buscar('.trilho',area);
  const cards = todos('.cartao',area);
  const [anterior,proximo] = todos('.controles button',area);
  const contador = buscar('.contador',area);
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)');
  let indice = 0, porTela, limite, timer, toque, parado = false, visivel = false;

  function exibir(posicao) {
    indice = Math.max(0, Math.min(posicao, limite));
    const distancia = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(trilho).gap);
    trilho.style.transform = 'translateX(' + (-distancia * indice) + 'px)';
    contador.textContent = (indice + 1) + ' / ' + (limite + 1);
    anterior.disabled = indice === 0;
    proximo.disabled = indice === limite;
    cards.forEach((card, i) => { card.inert = i < indice || i >= indice + porTela; });
  }
  function automatico() {
    clearInterval(timer);
    if (parado || !visivel || !limite || reduzido.matches || document.hidden || area.matches(':hover,:focus-within')) return;
    timer = setInterval(() => exibir(indice === limite ? 0 : indice + 1), 5000);
  }
  function interagir() {
    parado = true;
    clearInterval(timer);
    contador.setAttribute('aria-live','polite');
  }
  function medir() {
    porTela = Number(getComputedStyle(area).getPropertyValue('--por-tela'));
    limite = Math.max(0, cards.length - porTela);
    buscar('.controles',area).hidden = limite === 0;
    janela.tabIndex = limite ? 0 : -1;
    exibir(indice);
    automatico();
  }
  anterior.onclick = () => {interagir(); exibir(indice - 1);};
  proximo.onclick = () => {interagir(); exibir(indice + 1);};
  area.addEventListener('keydown', e => {
    const destinos = { ArrowRight: indice + 1, ArrowLeft: indice - 1, Home: 0, End: limite };
    if (!Object.hasOwn(destinos,e.key)) return;
    e.preventDefault();
    interagir();
    janela.focus({preventScroll:true});
    exibir(destinos[e.key]);
  });
  janela.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || !e.isPrimary) return;
    toque = [e.clientX, e.clientY];
    janela.setPointerCapture(e.pointerId);
  });
  janela.addEventListener('pointercancel', () => {toque = null;});
  janela.addEventListener('pointerup', e => {
    if (!toque) return;
    const dx = e.clientX - toque[0], dy = e.clientY - toque[1];
    toque = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      interagir();
      exibir(indice + Math.sign(-dx));
    }
  });
  area.addEventListener('mouseenter', () => clearInterval(timer));
  area.addEventListener('mouseleave', automatico);
  area.addEventListener('focusin', interagir);
  document.addEventListener('visibilitychange', automatico);
  reduzido.onchange = automatico;
  new ResizeObserver(medir).observe(janela);
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    automatico();
  },{threshold:.25}).observe(area);
  medir();
}

function janelas() {
  for (const dialog of todos('dialog')) {
    buscar('.fechar',dialog).onclick = () => dialog.close();
    dialog.addEventListener('click',e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
  }
  const detalhes = buscar('#detalhes');
  todos('[data-detalhes]').forEach(botao => {
    botao.onclick = () => {
      const card = botao.closest('.cartao');
      buscar('.detalhe',detalhes).replaceChildren(buscar('.recorte',card).cloneNode(true));
      buscar('h2',detalhes).textContent = buscar('h3',card).textContent;
      buscar('.explicacao',detalhes).replaceChildren(buscar('template',card).content.cloneNode(true));
      detalhes.showModal();
    };
  });
  todos('[data-escolher]').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      buscar('#escolha').showModal();
    };
  });
  todos('#escolha a').forEach(a => a.onclick = () => todos('dialog[open]').reverse().forEach(d => d.close()));
}

function playlist(raiz) {
  const itens = todos('.itens button',raiz);
  const video = buscar('video',raiz);
  const capa = buscar('.capa',raiz);
  const tocar = buscar('.reproduzir',raiz);
  const ampliar = buscar('.ampliar',raiz);
  const alternativa = buscar('.alternativa',raiz);
  const caixa = buscar('#imagem');
  let atual;
  function escolher(item) {
    video.pause();
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
    atual = item;
    itens.forEach(b => b.setAttribute('aria-pressed', b === item));
    const titulo = buscar('span',item).textContent;
    capa.alt = titulo;
    capa.src = buscar('.fundo',raiz).src = buscar('img',item).src;
    video.hidden = alternativa.hidden = true;
    capa.hidden = false;
    tocar.hidden = !item.dataset.video;
    ampliar.hidden = !tocar.hidden;
    tocar.setAttribute('aria-label','Reproduzir vídeo — ' + titulo);
    video.setAttribute('aria-label',titulo);
    alternativa.href = buscar('.original',raiz).href = item.dataset.url;
  }
  function falha() {
    if (!video.hasAttribute('src')) return;
    video.hidden = true;
    alternativa.hidden = tocar.hidden = capa.hidden = false;
  }
  tocar.onclick = () => {
    todos('video').forEach(outro => outro.pause());
    video.src = atual.dataset.video;
    tocar.hidden = capa.hidden = alternativa.hidden = true;
    video.hidden = false;
    video.focus({preventScroll:true});
    video.play().catch(erro => { if (erro.name !== 'AbortError') falha(); });
  };
  video.onerror = falha;
  video.onplay = () => todos('video').filter(v => v !== video).forEach(v => v.pause());
  ampliar.onclick = () => {
    const img = buscar('img',caixa);
    img.src = capa.src;
    img.alt = capa.alt;
    caixa.showModal();
  };
  itens.forEach(item => item.onclick = () => escolher(item));
  escolher(itens[0]);
}

function contato() {
  const form = buscar('form');
  const {nome,telefone,unidade,email} = form.elements;
  const botao = buscar('button[type=submit]',form);
  const status = buscar('[role=status]',form);
  let ocupado = false;
  function validar() {
    const digitos = telefone.value.replace(/\D/g,'');
    nome.setCustomValidity(nome.value.trim().length === 1 || (nome.value && !nome.value.trim()) ? 'Informe seu nome completo.' : '');
    telefone.setCustomValidity(digitos && !/^[1-9]{2}9\d{8}$/.test(digitos) ? 'Informe o DDD e os nove dígitos do celular.' : '');
    email.setCustomValidity(email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value) ? 'Confira o endereço de e-mail.' : '');
  }
  telefone.addEventListener('input', () => {
    let digitos = telefone.value.replace(/\D/g,'');
    if (digitos.startsWith('55') && digitos.length > 11) digitos = digitos.substring(2);
    if (digitos.length > 2) digitos = '(' + digitos.slice(0,2) + ') ' + digitos.slice(2,11);
    if (digitos.length > 10) digitos = digitos.slice(0,10) + '-' + digitos.slice(10);
    telefone.value = digitos;
  });
  form.addEventListener('input', () => {validar(); if (!ocupado) status.textContent = '';});
  form.onsubmit = async e => {
    e.preventDefault();
    validar();
    if (ocupado || !form.reportValidity()) return;
    const dados = Object.fromEntries(new FormData(form));
    const selecionada = unidade.selectedOptions[0];
    ocupado = botao.disabled = true;
    form.setAttribute('aria-busy','true');
    try {
      if (form.dataset.endpoint) {
        status.textContent = 'Enviando solicitação…';
        const resposta = await fetch(form.dataset.endpoint, {
          method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(dados),
          signal: AbortSignal.timeout(15000)
        });
        if (!resposta.ok || (await resposta.json()).ok !== true) throw Error();
        form.reset();
        status.textContent = 'Solicitação recebida. Aguarde a confirmação do horário pela equipe.';
      } else {
        const texto = [form.dataset.mensagem,'Nome: '+dados.nome.trim(),'E-mail: '+dados.email,
          'WhatsApp: '+dados.telefone,'Unidade: '+selecionada.textContent,dados.mensagem.trim()].filter(Boolean).join('\n');
        const link = document.createElement('a');
        link.href = 'https://wa.me/' + selecionada.dataset.whatsapp + '?text=' + encodeURIComponent(texto);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Abrir WhatsApp';
        status.replaceChildren('Revise e envie a mensagem no WhatsApp. Se a janela não abriu, use o link. ',link);
        link.click();
        await new Promise(resolver => setTimeout(resolver,1200));
      }
    } catch {
      status.textContent = 'Não foi possível enviar. Confira sua conexão e tente novamente ou fale com a recepção pelo WhatsApp.';
    } finally {
      ocupado = botao.disabled = false;
      form.removeAttribute('aria-busy');
    }
  };
}
navegacao();
carrossel();
janelas();
todos('.playlist').forEach(playlist);
contato();
