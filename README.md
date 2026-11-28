# Lu Costa Planejados

Site estático. Servir `dist/`; não há compilação nem dependências.

## Configuração oficial

Editar `dist/site-config.js`:

- `whatsappNumber`: número oficial com código do país e DDD, apenas dígitos. Vazio mantém CTAs na seção de contato e formulário oculto, sem simular envio. Todos os links e o formulário usam este único valor.
- `signatureImage`: caminho da assinatura manuscrita digitalizada aprovada. Vazio conserva o espaço abaixo da apresentação sem imagem.
- `projects`: fotografias reais aprovadas com caminho, texto alternativo descritivo, título, categoria e dimensões. A galeria mantém a grade e a ampliação originais. Categorias: Cozinhas, Salas, Quartos, Escritórios, Outros ambientes. Nenhuma imagem anterior foi reutilizada como projeto confirmado.
- `googleBusinessUrl`: URL oficial do Perfil da Empresa no Google.
- `googleReviewsEmbedUrl`: manter vazio enquanto o widget EmbedSocial fornecido pelo usuário estiver ativo em `#google-reviews`, no HTML. Referência: `6f4775e8501919bd93c1c93fef26a7436547f6ed`. Conteúdo, aparência e idioma são configurados no EmbedSocial. Preservar a atribuição do fornecedor e não acrescentar avaliações fictícias. O marcador de produto de loja não se aplica a este site institucional.
- `metaPixelId`: reservado para configuração posterior. Vazio não carrega o Pixel. Revisar a configuração de privacidade antes de ativar rastreamento.

O evento `whatsapp_handoff` representa somente a abertura do WhatsApp, nunca uma mensagem enviada ou venda confirmada. Dados pessoais do formulário não são enviados ao dataLayer; os UTMs seguem na mensagem para atribuição do atendimento.

As quatro imagens de ambientes e a assinatura fornecidas pelo usuário em 8 de setembro de 2026 foram integradas à capa, introdução, galeria, princípios, contato e apresentação pessoal. Os arquivos enviados são preservados sem alteração; os enquadramentos responsivos são feitos no CSS. As fotos de ambientes anteriores e a assinatura anterior não são usadas na página. A foto da profissional e o monograma foram mantidos. Title, description, canonical e LocalBusiness usam apenas nome, domínio e área de atendimento informados; telefone, endereço e avaliações não são inventados.

Revisar a publicação e a configuração do domínio lucostamoveis.com separadamente da versão salva no Sites.
