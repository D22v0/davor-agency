const $ = selector=>document.querySelector(selector)
const openerButton = $('#open')
const menu = $('#menu')
openerButton.onclick = ()=>{
  menu.showModal()
  openerButton.setAttribute('aria-expanded','true')
}
$('#close').onclick = ()=>menu.close()
menu.onclick = e=>{if(e.clientX<menu.getBoundingClientRect().left) menu.close()}
menu.onclose = ()=>{
  openerButton.setAttribute('aria-expanded','false')
  openerButton.focus()
}
matchMedia('(min-width:1024px)').onchange=e=>{if(e.matches) menu.close()}

const variant = $('[name=variant]')
function syncVariant(){
  if(variant) Array.from($('#inquiry').children).forEach((el,i)=>el.hidden=i!==variant.selectedIndex)
}
if(variant) variant.onchange=syncVariant
window.addEventListener('pageshow',syncVariant)

document.querySelectorAll('.thumbs button').forEach(btn=>{
  btn.onclick=()=>{
    $('.gallery .pack').replaceChildren(btn.firstElementChild.cloneNode())
    $('.thumbs [aria-pressed=true]').setAttribute('aria-pressed','false')
    btn.setAttribute('aria-pressed','true')
  }
})

const form=$('#filters')
if(form) {
  const {q,categoria,marca,ordem}=form.elements
  const limit=Math.min(24,Math.max(1,+form.dataset.limit))
  const grid=$('.grid')
  const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[-\s]+/g,' ').trim()
  const items=Array.from(grid.children,el=>{
    const name=el.querySelector('h3').textContent
    const {cat,category,brand}=el.dataset
    return {el,name,cat,brand,search:normalize([name,category,brand].join(' '))}
  })
  function render(requested,mode='replaceState'){
    const term=normalize(q.value)
    const results=items.filter(item=>item.search.includes(term)&&(!categoria.value||categoria.value===item.cat)&&(!marca.value||marca.value===item.brand))
    if(ordem.value) results.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')*(ordem.value==='az'?1:-1))
    const total=results.length
    const pages=Math.max(1,Math.ceil(total/limit))
    const page=/^[1-9]\d*$/.test(requested)?Math.min(+requested,pages):1
    const params=new URLSearchParams()
    for(const [key,value] of new FormData(form)) if(value) params.set(key,value)
    if(page>1) params.set('pagina',page)
    const path=location.pathname+(params.size?'?'+params:'')+location.hash
    if(path!==location.pathname+location.search+location.hash) history[mode](null,'',path)
    $('#toggle span').textContent='('+[categoria,marca,ordem].filter(el=>el.value).length+')'
    $('#clear').disabled=!(q.value||categoria.value||marca.value||ordem.value)
    $('#count').textContent=total===1?'1 produto':total+' produtos'
    $('#empty').hidden=total>0
    grid.replaceChildren(...results.slice((page-1)*limit,page*limit).map(i=>i.el))
    const nav=$('.pages')
    nav.replaceChildren()
    function step(label,n) {
      const b=document.createElement('button')
      b.className='btn outline'
      b.textContent=label
      b.disabled=n<1||n>pages
      b.onclick=()=>{
        render(n,'pushState')
        $('#count').tabIndex=-1
        $('#count').focus()
        $('#count').scrollIntoView({block:'start'})
      }
      nav.append(b)
    }
    if(pages>1) {
      step('Anterior',page-1)
      nav.append(`Página ${page} de ${pages}`)
      step('Próxima',page+1)
    }
  }
  let typing=false
  function restore(){
    typing=false
    const params=new URLSearchParams(location.search)
    for(const el of [q,categoria,marca,ordem]){
      el.value=params.get(el.name)||''
      if(el.selectedIndex===-1) el.selectedIndex=0
    }
    render(params.get('pagina'))
  }
  window.addEventListener('popstate',restore)
  window.addEventListener('pageshow',restore)
  restore()
  if(location.hash==='#busca') q.focus()
  form.onsubmit=e=>{e.preventDefault();typing=false;render(1)}
  q.oninput=()=>{render(1,typing?'replaceState':'pushState');typing=true}
  q.onblur=()=>typing=false
  for(const select of [categoria,marca,ordem]) select.onchange=()=>render(1,'pushState')
  $('#toggle').onclick=()=>{
    const expanded=form.classList.toggle('expanded')
    $('#toggle').setAttribute('aria-expanded',expanded)
  }
  $('#clear').onclick=$('#empty button').onclick=()=>{
    form.reset()
    render(1,'pushState')
    q.focus()
  }
}

