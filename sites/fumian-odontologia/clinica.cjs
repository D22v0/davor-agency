// Conteúdo da home. Depois de editar, rode node gerar.cjs.
const instagram = 'https://www.instagram.com/fumianodontologia/';
const implantes = 'https://www.instagram.com/p/DfXQYW3kVS9/';
const avaliacoes = 'https://www.instagram.com/p/DfPZ4tjkcUt/';
const recepcao = '5522998976983';

module.exports = {
  nome: 'Fumian Odontologia',
  titulo: 'Fumian Odontologia | Implantes em São Pedro da Aldeia, RJ',
  descricao: 'Conheça a Fumian Odontologia no Centro de São Pedro da Aldeia, RJ. Agende sua avaliação para implantes dentários, próteses, ortodontia e outros cuidados.',
  logo: 'assets/fumian.svg',
  icone: 'assets/simbolo.svg',
  instagram,
  responsavel: 'Dr. Italo Souza Fumian · CRO-RJ 40811',
  registro: 'EPAO-RJ 7697',
  creditoRodape: null, // { texto, url }
  marca: {
    'brand-primary': '#241b18', 'brand-accent': '#946822', 'brand-on-primary': '#ffffff',
    'brand-light': '#f2ce89', 'surface': '#ffffff', 'surface-muted': '#f8f7f5',
    'text': '#231f1d', 'text-muted': '#5c5855', 'border': '#ccc9c5',
    'divider': '#c9c5c1', 'whatsapp': '#0cb97b'
  },
  navegacao: [
    ['Home', '#inicio'], ['Especialidades', '#especialidades'], ['Blog', '#blog'],
    ['Quem Somos', '#quem'], ['Contato', '#contato']
  ],
  hero: {
    rotulo: 'Bem-vindo à Fumian Odontologia',
    titulo: 'Seu sorriso de volta com implantes dentários em São Pedro da Aldeia',
    destaque: 'implantes dentários',
    resumo: 'Há 15 anos, o Dr. Italo Fumian e sua equipe cuidam de sorrisos na Região dos Lagos. Agende uma avaliação individual.',
    desktop: 'assets/sorriso.webp', largo: 'assets/sorriso-largo.webp', celular: 'assets/sorriso-mobile.webp',
    alt: 'Dr. Italo Fumian ao lado de uma paciente na clínica', foco: '50% 7%'
  },
  servicos: { rotulo: 'Serviços', titulo: 'Conheça nossas especialidades' },
  tratamentos: [
    {
      nome: 'Implantes', foto: 'assets/implantes-5.webp', recorte: 'implante',
      alt: 'Modelo de uma arcada com implantes e coroas',
      texto: 'Perdeu um ou mais dentes? Na avaliação, o dentista examina sua boca, conversa sobre o que mudou na sua rotina e explica se o implante é uma opção para você.'
    },
    {
      nome: 'Próteses', foto: 'assets/implantes-3.webp', recorte: 'protese',
      alt: 'Modelo de uma prótese dentária',
      texto: 'Se você precisa substituir dentes ou quer revisar a prótese que já usa, conte como se sente ao mastigar e falar. A equipe vai avaliar o encaixe e conversar sobre as opções para o seu caso.'
    },
    {
      nome: 'Ortodontia', foto: 'assets/ortodontia.webp',
      alt: 'Sorriso com aparelho ortodôntico fixo',
      texto: 'Na consulta de ortodontia, o dentista avalia o alinhamento dos dentes e como eles se encaixam ao fechar a boca. Você pode tirar dúvidas sobre o uso do aparelho e as consultas de acompanhamento.'
    },
    {
      nome: 'Endodontia', foto: 'assets/endodontia.webp',
      alt: 'Modelo didático de um dente visto por dentro',
      texto: 'Recebeu um encaminhamento para tratamento de canal? Traga os exames que já tiver. O dentista vai avaliar o dente e explicar as etapas do tratamento indicado.'
    },
    {
      nome: 'Clínica geral', foto: 'assets/clinica.webp',
      alt: 'Exame do sorriso com espelho odontológico',
      texto: 'Uma consulta de rotina é um bom momento para falar sobre o que incomoda, revisar seus cuidados diários e planejar os próximos passos com o dentista.'
    }
  ],
  banner: {
    titulo: 'Outros cuidados que você encontra na Fumian',
    foto: 'assets/recepcao.webp', celular: 'assets/recepcao-mobile.webp', alt: 'Recepção da Fumian Odontologia',
    complementares: ['Consulta de rotina', 'Coroas dentárias', 'Tratamento de canal', 'Manutenção de aparelho']
  },
  blog: {
    titulo: 'Blog da Fumian',
    itens: [
      { titulo: 'Dr. Italo responde às dúvidas dos pacientes', foto: 'assets/perguntas.webp',
        video: 'assets/perguntas.mp4', duracao: '1:27', url: 'https://www.instagram.com/p/DfC5gGcxnFD/' },
      ...['A falta de um dente na hora de comer', 'O que mudou no seu sorriso?', 'Função e conforto na reabilitação',
        'Voltar a comer com tranquilidade', 'Como planejamos o tratamento'].map((titulo, i) => ({
          titulo, foto: `assets/implantes-${i+1}.webp`, url: implantes
        }))
    ]
  },
  institucional: {
    rotulo: 'Sobre nós', titulo: 'Conheça a Fumian Odontologia',
    midia: 'assets/fumian-vertical.svg', alt: 'Fumian Odontologia — Saúde e Bem-Estar',
    paragrafos: [
      'Há 15 anos, a Fumian Odontologia atende em São Pedro da Aldeia. À frente da clínica, o Dr. Italo Souza Fumian reúne uma equipe com atuação em implantes dentários, próteses, ortodontia, endodontia e clínica geral.',
      'Algumas pessoas chegam aqui porque deixaram de comer algo de que gostam. Outras querem voltar a sorrir nas fotos. Na primeira consulta, queremos saber o que trouxe você até nós.',
      'O dentista avalia sua saúde bucal, apresenta as opções de tratamento e explica cada etapa. Assim, você tem tempo para tirar dúvidas e decidir como seguir.',
      'Nossa clínica fica no Centro, na Rua Epaminondas Pereira Nunes. Fale com a recepção para escolher um horário.'
    ]
  },
  depoimentos: {
    titulo: 'O que dizem nossos pacientes',
    itens: [
      { titulo: 'A história de um novo sorriso', foto: 'assets/sorriso-mobile.webp',
        video: 'assets/historia.mp4', duracao: '2:18', url: 'https://www.instagram.com/p/Dey6iH1Bwei/' },
      { titulo: 'A realização de um sonho', foto: 'assets/realizacao.jpg',
        video: 'assets/realizacao.mp4', duracao: '3:21', url: 'https://www.instagram.com/p/DfhtcJWRTmO/' },
      ...['O acolhimento da equipe', 'A consulta com o Dr. Italo', 'Atenção durante o atendimento'].map((titulo, i) => ({
        titulo, foto: `assets/avaliacao-${i+1}.webp`, url: avaliacoes
      }))
    ]
  },
  contato: {
    titulo: 'Entre em contato conosco', cta: 'Agende sua avaliação', cabecalho: 'Entrar em contato',
    instrucao: 'Preencha seus dados e revise a mensagem no WhatsApp. Nossa recepção confirma o horário com você.',
    whatsappGeral: recepcao, mensagem: 'Olá, Fumian Odontologia! Gostaria de agendar uma avaliação.',
    endpoint: null // Se configurado, deve receber JSON via POST e responder { "ok": true }.
  },
  unidades: [{
    id: 'sao-pedro', nome: 'São Pedro da Aldeia',
    endereco: 'Rua Epaminondas Pereira Nunes, 170 – Centro, São Pedro da Aldeia – RJ',
    telefone: '5522974060786', whatsapp: recepcao,
    horario: 'Segunda a sexta, das 8h às 18h30',
    mapaEmbed: 'https://www.google.com/maps?q=-22.8361357,-42.098974&hl=pt-BR&z=16&output=embed',
    mapaLink: 'https://www.google.com/maps/search/?api=1&query=Fumian+Odontologia&query_place_id=ChIJ9b2AGFsPlwAR_cNejwugMgY'
  }]
};
