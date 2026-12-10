# Checklist de publicação na Hostinger

Projeto [ ] · domínio [ ] · versão/commit [ ] · janela [ ] · responsável [ ]

## Antes de publicar

- [ ] Registrar aceite por escrito e autorização para mexer na hospedagem e no DNS.
- [ ] Confirmar plano, domínio, destino de publicação e requisitos da aplicação. Para PHP/HTML, conferir a raiz do domínio no hPanel, normalmente `public_html`.
- [ ] Guardar uma cópia restaurável de arquivos, banco quando houver e registros DNS que serão alterados. Registrar local e responsável pela restauração.
- [ ] Revisar a versão em homologação. Preparar somente os arquivos públicos do build. Excluir `.git`, configurações locais, credenciais e backups.
- [ ] Revisar registros DNS existentes, especialmente os de e-mail. Salvar os valores originais dos registros que precisarem mudar.

## Na janela aprovada

- [ ] Enviar a versão ao destino confirmado pelo método compatível com o plano. Aplicações com banco exigem procedimento próprio de migração e configuração.
- [ ] Alterar somente os registros DNS aprovados. Validar certificado TLS e redirecionamento HTTPS nas variantes do domínio que estiverem em uso.
- [ ] Testar página inicial, navegação, imagens, página de erro e fluxos de contato, pedido, reserva ou agenda. Testar em celular e desktop e confirmar recebimento de um contato de teste.
- [ ] Registrar evidências, horário, versão e comunicar a entrega pelo canal combinado.

## Reversão

Se HTTPS, conteúdo essencial ou a ação principal falhar e não puder ser restabelecido na janela, restaure a versão anterior e, quando necessário, o banco compatível. Restaure os valores DNS alterados se fizerem parte da falha. Confirme o retorno do fluxo principal e registre o incidente.

[Envio de arquivos e backups](https://www.hostinger.com/support/how-to-upload-a-website-from-backups/) · [Restauração de backups](https://www.hostinger.com/support/4283700-how-to-restore-backups-at-hostinger/)
