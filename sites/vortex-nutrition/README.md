# Vortex Nutrition

O projeto usa Node.js 22 ou superior, HTML estático e JavaScript no navegador. Execute os comandos na pasta `vortex-nutrition`.

- `npm run dev` gera as páginas e inicia o servidor em http://127.0.0.1:4173. Para escolher outra porta no PowerShell, defina `$env:PORT = '4180'` antes de iniciar.
- `npm run build` atualiza os HTML e o sitemap depois de alterações em `loja.mjs`, `icons.mjs` ou `build.mjs`. O CSS, o JavaScript do navegador e as imagens ficam diretamente em `dist`. Preserve esses arquivos ao gerar o site.
- Para testes, instale o Chrome e rode `npm ci`. Em outro terminal, com o site ativo, use `npm test`. Se a prévia usar a porta 4180, defina `$env:BASE_URL = 'http://127.0.0.1:4180'` no terminal de testes. As capturas ficam em `.test`.
- Para hospedar, sirva `dist` com rotas sem extensão para os HTML e `404.html` como página de erro. A geração mantém a lista de rotas em `.openai/pages.json` para retirar fichas despublicadas.

## Conteúdo

Edite `storeConfig` em `loja.mjs` para mudar marca, tema, destaque de abertura, canais, endereço, horários e domínio canônico. As categorias controlam nome, slug, ícone, ordem e visibilidade na home. Cada produto publicado precisa de id, slug, nome, marca, categoria, apresentação (`size`) e lista `media` com objetos `{src, alt}`. Sem foto, use uma lista vazia. O campo `featured` controla a vitrine.

Campos opcionais de produto incluem `variants` (lista de textos), `sku`, `priceCents`, `available`, `description`, `details`, `ingredients`, `nutrition` e `manufacturer`. Os textos devem ser fornecidos pela loja. Preços em centavos são exibidos em reais na ficha. A busca é local. O WhatsApp abre a conversa e deixa o envio a cargo do visitante.

## Antes de abrir ao público

1. Substituir os 16 exemplos e as imagens ilustrativas geradas por IA pelos dados e fotos de produtos autorizados. As marcas Pico e Norte são exemplos. Confirmar sabores, tamanhos, SKUs, preços, disponibilidade e dados de rótulo, caso sejam exibidos.
2. Validar o uso da foto da pessoa na loja e do símbolo da marca. A assinatura tipográfica junto ao símbolo foi composta para a prévia.
3. Confirmar horários, canais e domínio definitivo. Com o catálogo aprovado, trocar `demo` para `false` para retirar os avisos e o noindex e usar a mensagem de consulta comercial. Gerar as páginas novamente.
4. Sobre, serviços e guias ficaram fora desta versão por falta de conteúdo aprovado. Não há pagamentos nem formulário de envio.

## Referências

- [Página da Vortex](https://vortexnutrition.webflow.io/) com símbolo, WhatsApp e Instagram.
- [Cadastro local](https://localtreino.com/lojas-de-suplementos/cabo-frio/vortex-nutrition/) com endereço, horários e [foto hospedada pelo Google](https://lh3.googleusercontent.com/p/AF1QipM4X4EMWaTyGrRMgk78QYrsFIPS6yHBwi3R-ALG=w1200). As coordenadas e o link do Maps vieram do pedido.
- A captura da Vital Store guiou a ênfase na cidade e o acesso ao atendimento nos cartões. A grade e a ordem das seções seguem a spec do projeto.
- Bricolage Grotesque e DM Sans são servidas localmente com as licenças em `dist/assets`.

