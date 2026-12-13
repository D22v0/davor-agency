import { mkdirSync, writeFileSync, existsSync, readFileSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { storeConfig as s, categories, products } from './loja.mjs'
import { icon } from './icons.mjs'

const published = products.filter(p=>p.published)
const cats = [...categories].sort((a,b)=>a.order-b.order)
const category = p=>cats.find(c=>c.slug===p.category)
const url = p=>'/produtos/'+p.slug
const filtered = c=>'/produtos?categoria='+c.slug
const safe = text=>String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const external='target="_blank" rel="noopener noreferrer"'
const routes = [['/','Início'],['/produtos','Produtos'],['/contato','Contato']]
const loc = s.location
const number = /^[1-9]\d{9,14}$/.test(s.whatsapp) ? s.whatsapp : ''
const instagram = s.instagram?'https://www.instagram.com/'+s.instagram+'/':''
const fallback = s.email?'mailto:'+s.email:instagram || loc.maps
const categoryLink = c=>`<a href="${filtered(c)}">${c.name}</a>`
const brand = `<a class="brand" href="/" aria-label="${s.name} – Início"><img src="${s.logo}" alt="" width="36" height="36"><span>${s.name.split(' ')[0]}<small>${s.name.split(' ').slice(1).join(' ')}</small></span></a>`
const nav = path=>routes.map(([href,text])=>`<a href="${href}" ${path===href?'aria-current="page"':href!=='/'&&path.startsWith(href+'/')?'aria-current="location"':''}>${text}</a>`).join('')
function chat(label,cls='',p,variant='') {
  if(!number && !fallback) return ''
  const channel = number?'WhatsApp':s.email?'e-mail':instagram?'Instagram':'Google Maps'
  const name = p?[p.name,p.brand,p.size,p.sku && 'SKU '+p.sku,variant].filter(Boolean).join(' · '):''
  const msg = !p ? `Olá! Vim pelo site da ${s.name} e gostaria de falar com a equipe.`
    : s.demo ? `Olá! Vi o exemplo ${name} no catálogo de demonstração da ${s.name}. Quais opções semelhantes vocês têm e quanto custam?`
    : `Olá! Vi ${name} no site da ${s.name} e gostaria de consultar ${p.available===false?'a reposição':'valor e disponibilidade'}.`
  const link = number?'https://wa.me/'+number+'?text='+encodeURIComponent(msg):fallback
  return `<a class="chat ${cls}" href="${safe(link)}" ${external} aria-label="${safe(p?'Consultar '+name+' pelo '+channel:'Falar com a loja pelo '+channel)}">${number?icon('whatsapp'):''}${number?label:p?'Consultar':channel}</a>`
}
const menu = path=>`<nav aria-label="Principal">${nav(path)}</nav>`
function header(path){
  const search=`<a class="icon" href="/produtos#busca" aria-label="Buscar produtos">${icon('search')}</a>`
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <header><div class="wrap top">${brand}${menu(path)}<div class="tools">${search}${chat('WhatsApp','btn')}<button class="icon" id="open" aria-controls="menu" aria-expanded="false" aria-label="Abrir menu">${icon('menu')}</button></div></div></header>
  <dialog id="menu" aria-label="Menu"><div class="line">${brand}<button class="icon" id="close" aria-label="Fechar menu" autofocus>${icon('close')}</button></div>${menu(path)}${chat('WhatsApp','btn')}</dialog>`
}
const address = `${loc.address}<br>${loc.city}<br>CEP ${loc.zip}`
const social = instagram?`<a href="${instagram}" ${external}>${icon('instagram')} @${s.instagram}</a>`:''
const footer = `<footer><div class="wrap"><div>${brand}<p>Suplementos e nutrição esportiva em Cabo Frio.</p></div>
<div><strong>Navegação</strong>${nav('')}</div><div><strong>Atendimento</strong>${chat(s.phoneLabel)}${social}${s.email?`<a href="mailto:${s.email}">${s.email}</a>`:''}</div>
<div><strong>Loja física</strong><a href="${safe(loc.maps)}" ${external}>${address}</a></div></div>
<div class="wrap copyright">© ${new Date().getFullYear()} ${s.name}${s.demo?' · Site de demonstração':''}</div></footer>`
const demo = s.demo?'<p class="demo">Catálogo de demonstração. Produtos e marcas ilustrativos.</p>':''
const galleryPhoto = `<img src="${s.hero.image}" srcset="${s.hero.srcset}" sizes="(min-width:1024px) 737px, 100vw" alt="${safe(s.hero.alt)}" width="756" height="1008" fetchpriority="high" style="object-position:${s.hero.position}">`
const browse = `<a href="/produtos" class="browse">Ver catálogo</a>`
const route = `<a href="${safe(loc.directions)}" ${external} class="btn outline">${icon('pin')}Como chegar</a>`
function picture(m,urgent=false) {
  return m?.src?`<img src="${m.src}" alt="${safe(m.alt)}" width="313" height="313" ${urgent?'fetchpriority="high"':'loading="lazy"'}>`:'<span>Foto indisponível</span>'
}
function card(p){
  return `<article class="card" data-brand="${safe(p.brand)}" data-cat="${p.category}" data-category="${category(p).name}">
    <a href="${url(p)}"><div class="pack">${picture(p.media[0])}</div><span class="meta">${p.brand}</span><h3>${p.name}</h3></a>
    <span class="size">${p.size}</span>${chat(p.available===false?'Reposição':'Consultar','btn',p)}</article>`
}
const grid = list=>`<div class="grid">${list.map(card).join('')}</div>`
const contact = `<div class="contact"><div><h2>Fale com a loja</h2><p>Consulte valores, sabores e disponibilidade com a equipe da Vortex.</p>${chat('Falar pelo WhatsApp','btn')}</div>
<div><strong>${icon('pin')}Loja em Cabo Frio</strong><p>${loc.address}<br>${loc.city}</p><a class="browse" href="${safe(loc.directions)}" ${external}>Como chegar</a></div>
<div><strong>${icon('clock')}Horários</strong><p>${loc.hours.join('<br>')}</p></div></div>`
const featured=published.filter(p=>p.featured).slice(0,s.featuredLimit)
function home(){
  return `<section class="hero">
    <div class="intro"><div class="eyebrow"><i></i>${s.name}</div>
    <h1>${s.hero.title}<em>${s.hero.emphasis}</em></h1>
    <p>${s.hero.description}</p>
    <div class="actions"><a class="btn" href="/produtos">${icon('grid')}Ver produtos</a>${chat('Falar com a loja','talk')}</div></div>
    <div class="photo">${galleryPhoto}</div>
  </section>
  <section id="categorias"><div class="line"><h2>Categorias</h2>${browse}</div>
  <div class="cats">${cats.filter(c=>c.visible).slice(0,6).map(c=>`<a href="${filtered(c)}">${icon(c.icon)}<span>${c.name}</span></a>`).join('')}</div></section>
  ${featured.length?`<section class="block"><div class="line"><h2>Produtos em destaque</h2>${browse}</div>${demo}${grid(featured)}</section>`:''}
  ${contact}`
}
function select(key,text,options){
  return `<label>${text}<select name="${key}">${options.map(([v,label])=>`<option value="${safe(v)}">${label}</option>`).join('')}</select></label>`
}
function catalog(){
  const brands=[...new Set(published.map(p=>p.brand))].sort()
  return `<section class="inside"><h1>Produtos</h1>${demo}
  ${!published.length?'<p>Catálogo em atualização.</p>'+chat('Falar com a loja','btn'):`
  <form id="filters" data-limit="${s.perPage}" role="search" action="/produtos">
    <label>Buscar produtos<span class="search">${icon('search')}<input type="search" placeholder="Nome, marca ou categoria" name="q" id="busca"></span></label>
    <button type="button" class="btn outline" id="toggle" aria-expanded="false" aria-controls="options">${icon('filter')}Filtros <span></span></button>
    <div id="options">
    ${select('categoria','Categoria',[['','Todas as categorias'],...cats.map(c=>[c.slug,c.name])])}
    ${select('marca','Marca',[['','Todas as marcas'],...brands.map(b=>[b,b])])}
    ${select('ordem','Ordenar por',[['','Em destaque'],['az','Nome A–Z'],['za','Nome Z–A']])}
    </div>
  </form>
  <div class="results"><span role="status" id="count"></span><button id="clear">Limpar filtros</button></div>
  ${grid(published)}
  <div id="empty" hidden><h2>Nenhum produto encontrado</h2><button class="btn">Limpar filtros</button></div>
  <nav class="pages" aria-label="Páginas de produtos"></nav>`}</section>`
}
function detail(p) {
  const c=category(p)
  const related=published.filter(o=>o!==p&&o.category===c.slug).slice(0,4)
  const details=[['Descrição',p.details],['Ingredientes',p.ingredients],['Tabela nutricional',p.nutrition],['Fabricante',p.manufacturer]]
  const variants=p.variants?.length?p.variants:['']
  const price=Number.isInteger(p.priceCents)?(p.priceCents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):fallback||number?'Consulte o valor':''
  return `<nav class="crumb" aria-label="Caminho"><a href="/">Início</a> / <a href="/produtos">Produtos</a> / ${categoryLink(c)} / <span aria-current="page">${p.name}</span></nav>
  <div class="detail">
    <div class="title"><span class="meta">${c.name}</span><h1>${p.name}</h1></div>
    <div class="gallery"><div class="pack">${picture(p.media[0],true)}</div>
      ${p.media.length>1?`<div class="thumbs">${p.media.map((m,i)=>`<button aria-pressed="${i===0}" aria-label="Foto ${i+1}">${picture(m)}</button>`).join('')}</div>`:''}</div>
    <div class="info">
      <strong>${p.brand} · ${p.size}</strong>${p.description?`<p>${p.description}</p>`:''}
      ${demo}
      ${p.variants?.length?select('variant','Opção',variants.map((v,i)=>[i,v])):''}
      <h3>${price}</h3>${typeof p.available==='boolean'?`<p>${p.available?'Disponível':'Indisponível'}</p>`:''}
      <div id="inquiry">${variants.map((v,i)=>`<div ${i?'hidden':''}>${chat(p.available===false?'Consultar reposição no WhatsApp':'Consultar no WhatsApp','btn',p,v)}</div>`).join('')}</div>
      ${details.filter(d=>d[1]).map(([title,value])=>`<details><summary>${title}</summary><p>${safe(value)}</p></details>`).join('')}
    </div>
  </div>
  ${related.length?`<section class="block"><div class="line"><h2>Mais em ${c.name}</h2></div>${grid(related)}</section>`:''}`
}
function contacts(){
  return `<section class="inside"><h1>Contato</h1><div class="panels">
    <div><h2>Fale com a Vortex</h2><p>Para consultar preços ou fazer seu pedido, entre em contato com a equipe da loja.</p>${chat(s.phoneLabel,'btn')}${social}
    <h3>Horários de atendimento</h3><p>${loc.hours.join('<br>')}</p></div>
    <div><a class="map" href="${safe(loc.maps)}" ${external} aria-label="Ver loja no Google Maps">${galleryPhoto}</a><h3>Loja em Cabo Frio</h3><p>${address}</p>${route}</div>
  </div></section>`
}

const paths = []
const dir = 'dist'
// A URL do CSS muda a cada alteração, inclusive para quem já abriu a prévia.
const styleVersion = createHash('sha256')
  .update(readFileSync('dist/style.css', 'utf8').replaceAll('\r\n', '\n'))
  .digest('hex').slice(0, 12)
const manifest='.openai/pages.json'
mkdirSync('.openai',{recursive:true})
if(existsSync(manifest)){
  for(const file of JSON.parse(readFileSync(manifest,'utf8'))) {
    if(/^dist\/(produtos\/[a-z0-9-]+|contato|produtos)\.html$/.test(file)&&existsSync(file)) unlinkSync(file)
  }
}
function page(path,title,description,html){
  const missing=path==='/404'
  if(!missing) paths.push(path)
  const canonical=s.domain+path
  const schema={'@context':'https://schema.org','@type':path==='/'?'Store':'WebPage',name:path==='/'?s.name:title,url:canonical,description}
  if(path==='/') Object.assign(schema,{address:{'@type':'PostalAddress',streetAddress:loc.address,addressLocality:'Cabo Frio',addressRegion:'RJ',postalCode:loc.zip,addressCountry:'BR'},...(number?{telephone:'+'+number}:{})})
  const file=dir+(path==='/'?'/index':path)+'.html'
  writeFileSync(file,`<!doctype html><html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(title)} · ${s.name}</title>
<meta name="description" content="${safe(description)}">
${s.demo||missing?'<meta name="robots" content="noindex">':''}
${missing?'':`<link rel="canonical" href="${canonical}"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`}
<link rel="icon" href="${s.logo}"><link rel="preload" href="/assets/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<style>:root{${Object.entries(s.theme).map(([k,v])=>'--'+k+':'+v).join(';')}}</style>
<link rel="stylesheet" href="/style.css?v=${styleVersion}"><script defer src="/app.js"></script></head>
<body>${header(path)}<main class="wrap" id="conteudo" tabindex="-1">${html}</main>${footer}</body></html>`)
}
if(new Set(published.map(p=>p.slug)).size!==published.length||published.some(p=>!category(p)||!/^([a-z0-9]+-)*[a-z0-9]+$/.test(p.slug))) throw Error('Verifique slugs e categorias')
mkdirSync('dist/produtos',{recursive:true})
page('/','Suplementos em Cabo Frio',s.description,home())
page('/produtos','Produtos','Explore o catálogo de suplementos e acessórios da '+s.name+' por categoria e marca.',catalog())
page('/contato','Contato','Confira o endereço, os horários e os canais de atendimento da '+s.name+'.',contacts())
for(const p of published) page(url(p),p.name+' – '+p.brand,[p.name,p.brand,p.size,s.name].join(' · '),detail(p))
page('/404','Página não encontrada','Volte ao catálogo.',`<section class="inside"><h1>Página não encontrada</h1>${browse}</section>`)
writeFileSync(manifest,JSON.stringify(paths.filter(p=>p!=='/').map(p=>'dist'+p+'.html')))
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>'<url><loc>'+s.domain+p+'</loc></url>').join('')}</urlset>`)
console.log(paths.length+' páginas geradas.')

