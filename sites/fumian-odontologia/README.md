# Fumian Odontologia

A página pronta está em [dist/index.html](dist/index.html). Pode ser aberta diretamente. A pasta `dist` é autônoma e pode ser servida por qualquer hospedagem estática com suporte a vídeo MP4.

## Alterações

Edite [clinica.cjs](clinica.cjs) e execute `node gerar.cjs` nesta pasta. O gerador não depende de pacotes externos. Imagens, vídeos e a fonte Inter estão em [dist/assets](dist/assets). Os arquivos de estilos e interações são [estilo.css](dist/estilo.css) e [interacoes.js](dist/interacoes.js). A geração substitui apenas o HTML. Para testar em um servidor local com Python instalado, execute `python -m http.server 4181 --bind 127.0.0.1 --directory dist`.

A configuração segue o prompt-base de clínicas. A navegação Blog abre uma seleção local de vídeos e posts. As especialidades abrem detalhes na própria página. A unidade é única. No rodapé, os registros profissionais ocupam o espaço reservado ao crédito de criação, que permanece opcional.

## Atendimento

O formulário usa o WhatsApp da recepção da unidade selecionada. Os campos são verificados no navegador e entram no texto da conversa. O site não salva os dados e não envia a mensagem por conta própria. O paciente precisa confirmar o envio no aplicativo. O agendamento depende de resposta da recepção.

Para integrar um sistema de atendimento, configure `contato.endpoint`, atualize `contato.instrucao` e gere novamente a página. O endereço deve aceitar POST com JSON contendo `nome`, `email`, `telefone`, `unidade` e `mensagem`. Para confirmar o recebimento, deve responder com status 2xx e `{"ok":true}`. Em caso de erro os valores ficam preservados. Se adicionar unidades e quiser escolher o destino em cada clique, deixe `whatsappGeral` vazio e mantenha um WhatsApp por unidade.

## Origem e revisão

- O [Google Maps](https://www.google.com/maps/search/?api=1&query=Fumian+Odontologia&query_place_id=ChIJ9b2AGFsPlwAR_cNejwugMgY) informa a unidade da Rua Epaminondas Pereira Nunes, 170 e o telefone (22) 97406-0786. A foto da recepção veio do link enviado. A fachada mostra o responsável técnico, o CRO, o EPAO e o [WhatsApp da recepção](https://wa.me/5522998976983), também identificado como Fumian Odontologia Recepção no próprio WhatsApp.
- O [perfil da clínica](https://www.instagram.com/fumianodontologia/) informa 15 anos de atuação e destaca implantes. O símbolo e a assinatura em SVG foram adaptados da identidade visual presente no perfil e na recepção.
- A [história de uma paciente](https://www.instagram.com/p/Dey6iH1Bwei/) forneceu a foto de abertura. O site também usa o [vídeo de perguntas](https://www.instagram.com/p/DfC5gGcxnFD/), o [segundo depoimento](https://www.instagram.com/p/DfhtcJWRTmO/), as [avaliações](https://www.instagram.com/p/DfPZ4tjkcUt/) e o [material sobre implantes](https://www.instagram.com/p/DfXQYW3kVS9/). Foram excluídos os convites de campanha com datas passadas.
- O [cadastro de serviços e horários](https://www.locaisdobrasil.com.br/encontre/dentistas/sao-pedro-da-aldeia-rj/fumian-odontologia/67bf56fcbae86c793e3e277e) complementou as especialidades e os dias de atendimento. O endereço dessa listagem diverge do Maps. Por isso a página usa o do pin enviado.
- As três imagens complementares de especialidades são ilustrativas. Os [prompts de geração](IMAGENS.md) e a [licença da fonte](dist/assets/inter-OFL.txt) acompanham o projeto.

Antes da divulgação pública, confirme com a clínica as autorizações de uso das mídias e dos depoimentos, os textos, os serviços e o horário da semana. Substitua os arquivos de marca pelos originais se disponíveis. A prévia foi preparada para acesso privado.
