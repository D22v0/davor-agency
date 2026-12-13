// Para publicar o catálogo oficial, substitua os exemplos e revise os canais antes de desativar demo.
export const storeConfig = {
  name: 'Vortex Nutrition', logo: '/assets/logo.svg', demo: true,
  domain: 'https://vortex-nutrition-cabo-frio.capableclout16.chatgpt.site',
  description: 'Loja de suplementos no Centro de Cabo Frio, RJ. Consulte produtos e fale com a Vortex Nutrition pelo WhatsApp.',
  whatsapp: '5522988469930',
  phoneLabel: '(22) 98846-9930',
  instagram: 'vortexnutritionbr', email: '',
  hero: {
    title: 'Sua loja de suplementos em ', emphasis: 'Cabo Frio.',
    description: 'Explore o catálogo e fale com a nossa equipe pelo WhatsApp para consultar preços e disponibilidade.',
    image: '/assets/loja.jpg', srcset: '/assets/loja-480.webp 480w, /assets/loja-756.webp 756w',
    alt: 'Mulher com uma coqueteleira Vortex em frente às prateleiras de suplementos da loja', position: '50% 45%'
  },
  location: {
    address: 'Rua Casemiro de Abreu, 19', city: 'Centro, Cabo Frio – RJ', zip: '28905-360',
    hours: ['Segunda a sexta, das 9h às 19h','Sábado, das 9h às 15h','Domingo fechado'],
    maps: 'https://www.google.com/maps/place/VORTEX+NUTRITION/@-22.8804547,-42.0299135,16z/data=!4m10!1m2!2m1!1swhey!3m6!1s0x9704ca392ffea1:0x342c322d8f6c3fee!8m2!3d-22.8804547!4d-42.0203863!15sCgR3aGV5WgYiBHdoZXmSAR12aXRhbWluX2FuZF9zdXBwbGVtZW50c19zdG9yZeABAA!16s%2Fg%2F11c4k7b1r2?entry=ttu',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=-22.8804547,-42.0203863',
  },
  theme: {
    page:'#faf9f6', surface:'#ffffff', 'surface-alt':'#fff2d1', text:'#181815', muted:'#57564f',
    brand:'#ffbf18', 'brand-hover':'#f0ae00', 'on-brand':'#15150e', 'brand-soft':'#fff4d4',
    border:'#e4e2db', 'control-border':'#87867d', focus:'#905300', footer:'#191916','on-footer':'#fffdf7',
    heading:'"Bricolage Grotesque", Arial, sans-serif', body:'"DM Sans", Arial, sans-serif'
  },
  featuredLimit: 8, perPage: 12, services: [], articles: []
}

export const categories = [
  ['whey-protein', 'Whey Protein', 'whey'], ['creatina','Creatina','scoop'],
  ['pre-treino','Pré-treino','bolt'], ['hipercaloricos','Hipercalóricos','mass'],
  ['vitaminas','Vitaminas','pills'], ['acessorios','Acessórios','shaker']
].map(([slug,name,icon],order)=>({slug,name,icon,order,visible:true}))

const samples = [
  ['Whey 100% Chocolate','Pico',0,'Pote de 900 g','whey-100-chocolate'],
  ['Creatina Monohidratada','Norte',1,'Pote de 300 g','creatina-monohidratada'],
  ['Pré-treino Energy','Pico',2,'Pote de 300 g','pre-treino-energy',['Limão','Frutas amarelas']],
  ['Hipercalórico Mass','Norte',3,'Refil de 1,5 kg','hipercalorico-mass',['Chocolate','Baunilha']],
  ['Whey Iso Baunilha','Norte',0,'Pote de 900 g','whey-iso-baunilha'],
  ['Creatina Pura','Pico',1,'Pote de 250 g','creatina-pura'],
  ['Pré-treino Frutas Vermelhas','Norte',2,'Pote de 200 g','pre-treino-frutas-vermelhas'],
  ['Hipercalórico Mass Pro','Pico',3,'Pote de 2 kg','mass-pro'],
  ['Multivitamínico Multi','Norte',4,'60 cápsulas','multi'],
  ['Vitamina D3','Pico',4,'60 cápsulas','vitamina-d3'],
  ['Coqueteleira','Pico',5,'600 ml','coqueteleira'],
  ['Garrafa Esportiva','Norte',5,'750 ml','garrafa-esportiva'],
  ['Whey Morango','Norte',0,'Refil de 900 g','whey-morango'],
  ['Creatina Refil','Pico',1,'Refil de 300 g','creatina-refil'],
  ['Magnésio','Norte',4,'60 cápsulas','magnesio'],
  ['Vitamina C','Pico',4,'90 cápsulas','vitamina-c']
]
export const products = samples.map(([name,brand,index,size,slug,variants],i)=>({
  id:i+1, name, brand, category:categories[index].slug, size, slug, variants,
  media:[{src:'/assets/'+(i+1)+'.webp',alt:name+' da marca '+brand}],
  featured:[0,1,2,3,4,8,10,12].includes(i), published:true,
  description: ['Proteína do soro do leite em pó.','Creatina em pó.','Pré-treino em pó.','Hipercalórico em pó.','Suplemento em cápsulas.', i===10?'Coqueteleira preta com tampa amarela.':'Garrafa azul translúcida com alça.'][index]
}))
